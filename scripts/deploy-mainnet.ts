import pino from 'pino';
import { WebSocket } from 'ws';
import { setNetworkId } from '@midnight-ntwrk/midnight-js-network-id';
import { deployContract, submitCallTx } from '@midnight-ntwrk/midnight-js-contracts';
import { DAppConnectorWalletAdapter, type EnvironmentConfiguration } from '@midnight-ntwrk/testkit-js';
import { MAINNET_CONFIG } from '../src/services/config.js';
import { MidnightWalletProvider, syncWallet } from '../src/services/wallet.js';
import { buildProviders } from '../src/services/providers.js';
import { CompiledFinancialProofContract, zkConfigPath } from '../contracts/index.js';

// Global WebSocket setup
// @ts-expect-error WebSocket global assignment
globalThis.WebSocket = WebSocket;

const logger = pino({
  level: 'info',
  transport: { target: 'pino-pretty' },
});

async function main() {
  for (const envFile of ['.env.local', '.env.mainnet', '.env']) {
    try {
      if (typeof (process as any).loadEnvFile === 'function') {
        (process as any).loadEnvFile(envFile);
      }
    } catch {}
  }

  logger.info('========================================================');
  logger.info('    MIDNIGHT MAINNET CONTRACT DEPLOYMENT ENGINE');
  logger.info('========================================================');

  const seed = process.env['MIDNIGHT_MAINNET_SEED']?.trim();
  const mnemonic = (process.env['MIDNIGHT_MAINNET_MNEMONIC'] || process.env['MIDNIGHT_PREPROD_MNEMONIC'])?.trim();

  if (!seed && !mnemonic) {
    logger.error('Missing Mainnet Wallet credentials!');
    logger.error('Set MIDNIGHT_MAINNET_MNEMONIC or MIDNIGHT_MAINNET_SEED in your .env.local file.');
    process.exit(1);
  }

  const config = MAINNET_CONFIG;
  logger.info(`Target Network: Midnight Mainnet`);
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

  logger.info('Connecting to Midnight Mainnet wallet and syncing indexed state...');
  const wallet = await MidnightWalletProvider.build(logger, envConfig, secret);
  await wallet.start();
  const state = await syncWallet(logger, wallet.wallet, 600_000);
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
  logger.info(`🔑 Mainnet Unshielded Address: ${unshieldedAddr.unshieldedAddress}`);
  logger.info(`🔑 Mainnet Dust Address:       ${dustAddr.dustAddress}`);

  const providers = buildProviders(wallet, zkConfigPath, config);

  logger.info('Deploying FinancialProofContract on Midnight Mainnet...');
  const privateStateId = `pvc_mainnet_state_${Date.now()}`;
  const deployed = await (deployContract as any)(providers, {
    compiledContract: CompiledFinancialProofContract,
    privateStateId,
    initialPrivateState: {},
  });

  const contractAddress = deployed.deployTxData.public.contractAddress;
  logger.info(`🎉 DEPLOYED SUCCESS ON MIDNIGHT MAINNET!`);
  logger.info(`   Contract Address: ${contractAddress}`);

  logger.info('Executing proveSpendingRatio circuit on Mainnet...');
  const spendingTx = await (submitCallTx as any)(providers, {
    compiledContract: CompiledFinancialProofContract,
    contractAddress,
    privateStateId,
    circuitId: 'proveSpendingRatio',
    args: [820n, 1000n, 75n],
  });

  logger.info(`✅ MAINNET TRANSACTION CONFIRMED! Tx Hash: ${spendingTx.public.txHash}`);
  logger.info(`   Mainnet Block Height: ${spendingTx.public.blockHeight}`);

  await wallet.stop();
  logger.info('Mainnet Deployment & Verification Complete!');
}

main().catch((err) => {
  logger.error(`Mainnet Deployment error: ${err}`);
  process.exit(1);
});
