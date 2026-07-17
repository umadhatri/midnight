import pino from 'pino';
import { WebSocket } from 'ws';
import { setNetworkId } from '@midnight-ntwrk/midnight-js-network-id';
import { deployContract, submitCallTx } from '@midnight-ntwrk/midnight-js-contracts';
import { CompiledContract } from '@midnight-ntwrk/midnight-js-protocol/compact-js';
import { DAppConnectorWalletAdapter, FaucetClient, type EnvironmentConfiguration } from '@midnight-ntwrk/testkit-js';
import { PREPROD_CONFIG } from '../src/services/config.js';
import { MidnightWalletProvider, syncWallet } from '../src/services/wallet.js';
import { buildProviders } from '../src/services/providers.js';
import { zkConfigPath } from '../contracts/index.js';
import { Contract } from '../contracts/managed/financial-proof/contract/index.js';

// Global WebSocket setup
// @ts-expect-error WebSocket global assignment
globalThis.WebSocket = WebSocket;

const logger = pino({
  level: 'info',
  transport: { target: 'pino-pretty' },
});

const CompiledFinancialProofContract: any = CompiledContract.make(
  'FinancialProofContract',
  Contract
).pipe(
  CompiledContract.withVacantWitnesses,
  CompiledContract.withCompiledFileAssets(zkConfigPath)
);

async function main() {
  // Load environment variables from local .env files if present
  for (const envFile of ['.env.local', '.env.preprod', '.env']) {
    try {
      if (typeof (process as any).loadEnvFile === 'function') {
        (process as any).loadEnvFile(envFile);
      }
    } catch {}
  }

  logger.info('========================================================');
  logger.info('   MIDNIGHT PREPROD TESTNET CONTRACT DEPLOYMENT ENGINE');
  logger.info('========================================================');

  const seed = process.env['MIDNIGHT_PREPROD_SEED']?.trim();
  const mnemonic = process.env['MIDNIGHT_PREPROD_MNEMONIC']?.trim();

  if (!seed && !mnemonic) {
    logger.error('Missing Preprod Wallet credentials!');
    logger.error('Set MIDNIGHT_PREPROD_SEED or MIDNIGHT_PREPROD_MNEMONIC in your shell or .env.preprod file.');
    logger.error(`Get test tokens from the Preprod Faucet: ${PREPROD_CONFIG.faucet}`);
    process.exit(1);
  }

  const config = PREPROD_CONFIG;
  logger.info(`Target Network: Preprod Testnet`);
  logger.info(`Node RPC: ${config.node}`);
  logger.info(`GraphQL Indexer: ${config.indexer}`);
  setNetworkId(config.networkId);

  const envConfig: EnvironmentConfiguration = {
    walletNetworkId: config.networkId,
    networkId: config.networkId,
    indexer: config.indexer,
    indexerWS: config.indexerWS,
    node: config.node,
    nodeWS: config.nodeWS,
    faucet: config.faucet,
    proofServer: config.proofServer,
  };

  const secret = seed ? { kind: 'seed' as const, value: seed } : { kind: 'mnemonic' as const, value: mnemonic! };

  logger.info('Connecting to Midnight Preprod wallet and syncing indexed state...');
  const wallet = await MidnightWalletProvider.build(logger, envConfig, secret);
  await wallet.start();
  await syncWallet(logger, wallet.wallet, 600_000);

  const adapter = new DAppConnectorWalletAdapter(
    {
      wallet: wallet.wallet as any,
      unshieldedKeystore: wallet.unshieldedKeystore,
      zswapSecretKeys: (wallet as any).zswapSecretKeys,
      dustSecretKey: (wallet as any).dustSecretKey,
    },
    envConfig,
  );

  const unshieldedAddr = await adapter.getUnshieldedAddress();
  const dustAddr = await adapter.getDustAddress();
  logger.info(`🔑 Wallet Unshielded Address: ${unshieldedAddr.unshieldedAddress}`);
  logger.info(`🔑 Wallet Dust Address:       ${dustAddr.dustAddress}`);

  if (envConfig.faucet) {
    logger.info(`========================================================`);
    logger.info(`  REQUESTING TEST TOKENS FROM MIDNIGHT PREPROD FAUCET`);
    logger.info(`========================================================`);
    
    const faucet = new FaucetClient(envConfig.faucet, logger);
    
    logger.info(`📤 Requesting Dust tokens for: ${dustAddr.dustAddress}`);
    let dustSuccess = false;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        await faucet.requestTokens(dustAddr.dustAddress);
        logger.info(`✅ Dust token request succeeded (attempt ${attempt}/3)`);
        dustSuccess = true;
        break;
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : String(err);
        logger.warn(`⚠️  Dust token request failed (attempt ${attempt}/3): ${errorMsg}`);
        if (attempt < 3) {
          logger.info(`Waiting 2s before retry...`);
          await new Promise((resolve) => setTimeout(resolve, 2000));
        }
      }
    }

    if (!dustSuccess) {
      logger.error(`❌ CRITICAL: Could not get Dust tokens after 3 attempts!`);
    }

    logger.info(`📤 Requesting Unshielded tokens for: ${unshieldedAddr.unshieldedAddress}`);
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        await faucet.requestTokens(unshieldedAddr.unshieldedAddress);
        logger.info(`✅ Unshielded token request succeeded (attempt ${attempt}/3)`);
        break;
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : String(err);
        logger.warn(`⚠️  Unshielded token request failed (attempt ${attempt}/3): ${errorMsg}`);
        if (attempt < 3) {
          logger.info(`Waiting 2s before retry...`);
          await new Promise((resolve) => setTimeout(resolve, 2000));
        }
      }
    }

    logger.info(`========================================================`);
    logger.info(`⏳ WAITING 30 SECONDS FOR TOKENS TO BE MINED...`);
    logger.info(`========================================================`);
    
    for (let i = 0; i < 2; i++) {
      logger.info(`⏱️  ${30 - i * 15}s remaining...`);
      await new Promise((resolve) => setTimeout(resolve, 15_000));
    }

    logger.info(`🔄 Re-syncing wallet to check token balance...`);
    await syncWallet(logger, wallet.wallet, 600_000, true);
    
    logger.info(`✨ Token sync complete. Ready to deploy contract.`);
  }

  const providers = buildProviders(wallet, zkConfigPath, config);

  logger.info('========================================================');
  logger.info('  DEPLOYING FINANCIAL PROOF CONTRACT');
  logger.info('========================================================');

  const privateStateId = `pvc_preprod_state_${Date.now()}`;
  const deployed = await (deployContract as any)(providers, {
    compiledContract: CompiledFinancialProofContract,
    privateStateId,
    initialPrivateState: {},
  });

  const contractAddress = deployed.deployTxData.public.contractAddress;
  logger.info(`🎉 DEPLOYED SUCCESS ON MIDNIGHT PREPROD!`);
  logger.info(`   Contract Address: ${contractAddress}`);
  logger.info(`   Private State ID: ${privateStateId}`);
  logger.info(`   Block Height: ${deployed.deployTxData.public.blockHeight}`);

  logger.info('========================================================');
  logger.info('  TESTING CIRCUIT: proveSpendingRatio');
  logger.info('========================================================');

  const spendingTx = await (submitCallTx as any)(providers, {
    compiledContract: CompiledFinancialProofContract,
    contractAddress,
    privateStateId,
    circuitId: 'proveSpendingRatio',
    args: [820n, 1000n, 75n],
  });

  logger.info(`✅ PREPROD TRANSACTION CONFIRMED!`);
  logger.info(`   Transaction Hash: ${spendingTx.public.txHash}`);
  logger.info(`   Block Height: ${spendingTx.public.blockHeight}`);

  logger.info('========================================================');
  logger.info('  ✨ PREPROD DEPLOYMENT & VERIFICATION COMPLETE ✨');
  logger.info('========================================================');
  logger.info(`Use this contract address in your frontend config:`);
  logger.info(`  CONTRACT_ADDRESS=${contractAddress}`);
  logger.info(`  PRIVATE_STATE_ID=${privateStateId}`);

  await wallet.stop();
}

main().catch((err) => {
  logger.error(`========================================================`);
  logger.error(`  ❌ PREPROD DEPLOYMENT FAILED`);
  logger.error(`========================================================`);
  const errorMsg = err instanceof Error ? err.message : String(err);
  const errorStack = err instanceof Error ? err.stack : '';
  logger.error(`Error: ${errorMsg}`);
  if (errorStack) logger.error(`Stack: ${errorStack}`);
  process.exit(1);
});