import pino from 'pino';
import { WebSocket } from 'ws';
import { setNetworkId } from '@midnight-ntwrk/midnight-js-network-id';
import { deployContract, submitCallTx } from '@midnight-ntwrk/midnight-js-contracts';
import type { EnvironmentConfiguration } from '@midnight-ntwrk/testkit-js';
import { getConfig } from '../src/services/config.js';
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

const ALICE_LOCAL_SEED = '0000000000000000000000000000000000000000000000000000000000000001';

async function main() {
  logger.info('========================================================');
  logger.info('   MIDNIGHT NETWORK LIVE CIRCUIT INTERACTION ENGINE');
  logger.info('========================================================');

  const config = getConfig();
  logger.info(`Connecting to Midnight Node at: ${config.node}`);
  logger.info(`Connecting to Midnight Indexer at: ${config.indexer}`);
  logger.info(`Connecting to Midnight Proof Server at: ${config.proofServer}`);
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

  logger.info('Building Midnight Wallet Provider from local master seed...');
  const wallet = await MidnightWalletProvider.build(logger, envConfig, {
    kind: 'seed',
    value: ALICE_LOCAL_SEED,
  });

  await wallet.start();
  await syncWallet(logger, wallet.wallet, 30_000);
  logger.info('Wallet sync complete!');

  const providers = buildProviders(wallet, zkConfigPath, config);

  logger.info('Deploying FinancialProofContract onto Midnight Network...');
  const privateStateId = `pvc_cli_state_${Date.now()}`;
  const deployed = await (deployContract as any)(providers, {
    compiledContract: CompiledFinancialProofContract,
    privateStateId,
    initialPrivateState: {},
  });

  const contractAddress = deployed.deployTxData.public.contractAddress;
  logger.info(`✅ CONTRACT DEPLOYED AT ADDRESS: ${contractAddress}`);

  logger.info('Executing proveSpendingRatio circuit (compliant: 154900, total: 159550, threshold: 75%)...');
  const spendingTx = await (submitCallTx as any)(providers, {
    compiledContract: CompiledFinancialProofContract,
    contractAddress,
    privateStateId,
    circuitId: 'proveSpendingRatio',
    args: [154900n, 159550n, 75n],
  });

  logger.info(`✅ SPLEXECUTION COMPLETE! Tx Hash: ${spendingTx.public.txHash}`);
  logger.info(`   Midnight Block Height: ${spendingTx.public.blockHeight}`);

  logger.info('Querying public ledger state on Midnight Indexer...');
  const state = await providers.publicDataProvider.queryContractState(contractAddress);
  if (state) {
    const ledgerState = ledger(state.data);
    logger.info(`   On-Chain Ledger State (lastSpendingRatio): ${ledgerState.lastSpendingRatio}`);
  }

  await wallet.stop();
  logger.info('Done! Successfully verified live execution on Midnight.');
}

main().catch((err) => {
  logger.error(`Live execution error: ${err}`);
  process.exit(1);
});
