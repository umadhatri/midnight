import pino from 'pino';
import { WebSocket } from 'ws';
import { setNetworkId } from '@midnight-ntwrk/midnight-js-network-id';
import { deployContract, submitCallTx } from '@midnight-ntwrk/midnight-js-contracts';
import { DAppConnectorWalletAdapter, FaucetClient, type EnvironmentConfiguration } from '@midnight-ntwrk/testkit-js';
import { PREPROD_CONFIG } from '../src/services/config.js';
import { MidnightWalletProvider, syncWallet } from '../src/services/wallet.js';
import { buildProviders } from '../src/services/providers.js';
import { CompiledFinancialProofContract, zkConfigPath, ledger } from '../contracts/index.js';

// Global WebSocket setup
// @ts-expect-error WebSocket global assignment
globalThis.WebSocket = WebSocket;

const logger = pino({
  level: 'info',
  transport: { target: 'pino-pretty' },
});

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
  const state = await syncWallet(logger, wallet.wallet, 600_000); // 10 min timeout for remote network sync
  const adapter = new DAppConnectorWalletAdapter(
    {
      wallet: wallet.wallet,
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
    logger.info(`Requesting test tokens from Preprod faucet for addresses...`);
    const faucet = new FaucetClient(envConfig.faucet, logger);
    await faucet.requestTokens(dustAddr.dustAddress).catch((err) => logger.warn(`Faucet dust request note: ${err.message}`));
    await faucet.requestTokens(unshieldedAddr.unshieldedAddress).catch((err) => logger.warn(`Faucet unshielded request note: ${err.message}`));
    logger.info(`⏳ Waiting 30s for faucet token transaction to be mined on Midnight block height...`);
    await new Promise((resolve) => setTimeout(resolve, 30_000));
    await syncWallet(logger, wallet.wallet, 600_000, true);
  }

  const providers = buildProviders(wallet, zkConfigPath, config);

  logger.info('Deploying FinancialProofContract on Midnight Preprod Network...');
  const privateStateId = `pvc_preprod_state_${Date.now()}`;
  const deployed = await (deployContract as any)(providers, {
    compiledContract: CompiledFinancialProofContract,
    privateStateId,
    initialPrivateState: {},
  });

  const contractAddress = deployed.deployTxData.public.contractAddress;
  logger.info(`🎉 DEPLOYED SUCCESS ON MIDNIGHT PREPROD!`);
  logger.info(`   Contract Address: ${contractAddress}`);

  logger.info('Executing proveSpendingRatio circuit on Preprod (compliant: 820, total: 1000, threshold: 75%)...');
  const spendingTx = await (submitCallTx as any)(providers, {
    compiledContract: CompiledFinancialProofContract,
    contractAddress,
    privateStateId,
    circuitId: 'proveSpendingRatio',
    args: [820n, 1000n, 75n],
  });

  logger.info(`✅ PREPROD TRANSACTION CONFIRMED! Tx Hash: ${spendingTx.public.txHash}`);
  logger.info(`   Preprod Block Height: ${spendingTx.public.blockHeight}`);

  await wallet.stop();
  logger.info('Preprod Deployment & Verification Complete!');
}

main().catch((err) => {
  logger.error(`Preprod Deployment error: ${err}`);
  process.exit(1);
});
