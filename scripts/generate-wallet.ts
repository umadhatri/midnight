import crypto from 'node:crypto';
import pino from 'pino';
import { setNetworkId } from '@midnight-ntwrk/midnight-js-network-id';
import { PREPROD_CONFIG } from '../src/services/config.js';
import { MidnightWalletProvider } from '../src/services/wallet.js';
import * as Rx from 'rxjs';

const logger = pino({
  level: 'info',
  transport: { target: 'pino-pretty' },
});

async function main() {
  logger.info('========================================================');
  logger.info('   MIDNIGHT PREPROD BECH32 ADDRESS GENERATOR');
  logger.info('========================================================');

  const rawSeed = crypto.randomBytes(32).toString('hex');
  setNetworkId('preprod');

  const envConfig = {
    walletNetworkId: 'preprod',
    networkId: 'preprod',
    indexer: PREPROD_CONFIG.indexer,
    indexerWS: PREPROD_CONFIG.indexerWS,
    node: PREPROD_CONFIG.node,
    nodeWS: PREPROD_CONFIG.nodeWS,
    faucet: PREPROD_CONFIG.faucet,
    proofServer: PREPROD_CONFIG.proofServer,
  };

  const walletProvider = await MidnightWalletProvider.build(logger, envConfig, {
    kind: 'seed',
    value: rawSeed,
  });

  const state = await Rx.firstValueFrom(walletProvider.wallet.state());
  const bech32Address = state.unshielded?.state?.publicKey?.address || 'N/A';
  const coinPubKey = walletProvider.getCoinPublicKey();

  logger.info('--------------------------------------------------------');
  logger.info(`✨ FRESH MIDNIGHT MASTER SEED (HEX):`);
  logger.info(`   ${rawSeed}`);
  logger.info('--------------------------------------------------------');
  logger.info(`🏛️ NETHERMIND FAUCET BECH32 WALLET ADDRESS:`);
  logger.info(`   ${bech32Address}`);
  logger.info('--------------------------------------------------------');
  logger.info(`Coin Public Key: ${coinPubKey}`);
  logger.info('--------------------------------------------------------');

  logger.info('Instructions for Nethermind Preprod Faucet:');
  logger.info(`1. Copy the Bech32 address: ${bech32Address}`);
  logger.info(`2. Open Faucet URL: ${PREPROD_CONFIG.faucet}`);
  logger.info('3. Paste the address and request tNIGHT test tokens!');
  logger.info('4. Run deployment script:');
  logger.info(`   export MIDNIGHT_PREPROD_SEED="${rawSeed}"`);
  logger.info('   MIDNIGHT_NETWORK=preprod npx vite-node scripts/deploy-preprod.ts');
}

main().catch((err) => {
  logger.error(`Error generating wallet: ${err}`);
  process.exit(1);
});
