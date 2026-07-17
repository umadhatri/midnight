import pino from 'pino';
import { WebSocket } from 'ws';
import { setNetworkId } from '@midnight-ntwrk/midnight-js-network-id';
import { DAppConnectorWalletAdapter, type EnvironmentConfiguration } from '@midnight-ntwrk/testkit-js';
import { PREPROD_CONFIG } from '../src/services/config.js';
import { MidnightWalletProvider, syncWallet } from '../src/services/wallet.js';

// Global WebSocket setup
// @ts-expect-error WebSocket global assignment
globalThis.WebSocket = WebSocket;

const logger = pino({
  level: 'info',
  transport: { target: 'pino-pretty' },
});

async function main() {
  // Load environment variables
  for (const envFile of ['.env.local', '.env.preprod', '.env']) {
    try {
      if (typeof (process as any).loadEnvFile === 'function') {
        (process as any).loadEnvFile(envFile);
      }
    } catch {}
  }

  logger.info('========================================================');
  logger.info('   MIDNIGHT PREPROD WALLET BALANCE CHECKER');
  logger.info('========================================================');

  const seed = process.env['MIDNIGHT_PREPROD_SEED']?.trim();
  const mnemonic = process.env['MIDNIGHT_PREPROD_MNEMONIC']?.trim();

  if (!seed && !mnemonic) {
    logger.error('Missing credentials! Set MIDNIGHT_PREPROD_SEED or MIDNIGHT_PREPROD_MNEMONIC');
    process.exit(1);
  }

  const config = PREPROD_CONFIG;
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

  logger.info('Connecting to wallet and syncing state...');
  const wallet = await MidnightWalletProvider.build(logger, envConfig, secret);
  await wallet.start();
  
  logger.info('Syncing wallet state (this may take 30-60 seconds)...');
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

  logger.info('========================================================');
  logger.info('  WALLET ADDRESSES');
  logger.info('========================================================');
  logger.info(`Unshielded Address: ${unshieldedAddr.unshieldedAddress}`);
  logger.info(`Dust Address:       ${dustAddr.dustAddress}`);

  logger.info('========================================================');
  logger.info('  WALLET STATE');
  logger.info('========================================================');
  
  if (state && typeof state === 'object') {
    logger.info(`Full Wallet State: %s`, JSON.stringify(state, null, 2));
  } else {
    logger.info(`Wallet State: ${state}`);
  }

  // Try to get balance from wallet
  const balance = (wallet.wallet as any).getBalance?.();
  if (balance) {
    logger.info('========================================================');
    logger.info('  WALLET BALANCE');
    logger.info('========================================================');
    logger.info(`Balance: ${balance}`);
  }

  logger.info('========================================================');
  logger.info('  RECOMMENDATIONS');
  logger.info('========================================================');
  
  logger.info('If balances are 0 or empty:');
  logger.info('  1. Request tokens from the faucet manually:');
  logger.info(`     ${config.faucet}`);
  logger.info('  2. Paste your Dust Address and request tokens');
  logger.info('  3. Wait 2-3 minutes for tokens to arrive');
  logger.info('  4. Run this check again to verify');
  logger.info('');
  logger.info('If you see balances > 0:');
  logger.info('  ✅ You\'re ready to deploy! Run: npx ts-node scripts/deploy-preprod-FIXED.ts');

  await wallet.stop();
}

main().catch((err) => {
  logger.error(`Error: ${err.message}`);
  logger.error(`Stack: ${err.stack}`);
  process.exit(1);
});