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
  const seed = '9e1eb801eb8b209149d6e43dd12c7d79adf679cdfe2c89f5c4f66ac08c06a98f';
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
    value: seed,
  });

  logger.info('========================================================');
  logger.info('   MIDNIGHT ADDRESS FORMAT INSPECTOR');
  logger.info('========================================================');

  logger.info(`Coin Public Key (raw hex): ${walletProvider.getCoinPublicKey()}`);
  logger.info(`Encryption Public Key: ${walletProvider.getEncryptionPublicKey()}`);
  
  if (walletProvider.unshieldedKeystore) {
    logger.info('Unshielded Keystore keys:');
    logger.info(JSON.stringify(walletProvider.unshieldedKeystore, null, 2));
  }

  // Check state
  const state = await Rx.firstValueFrom(walletProvider.wallet.state());
  if (state.unshielded) {
    logger.info('Unshielded State:');
    logger.info(JSON.stringify(state.unshielded, null, 2));
  }
}

main().catch((err) => {
  logger.error(`Error: ${err}`);
  process.exit(1);
});
