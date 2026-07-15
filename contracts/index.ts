import { CompiledContract } from '@midnight-ntwrk/midnight-js-protocol/compact-js';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

const currentDir = path.dirname(new URL(import.meta.url).pathname);
export const zkConfigPath = path.resolve(currentDir, 'managed', 'financial-proof');

const managedContractPath = path.resolve(zkConfigPath, 'contract', 'index.js');

const managed = typeof window === 'undefined' ? require(managedContractPath) : {};

export const Contract = managed.Contract;
export const ledger = managed.ledger;
export const pureCircuits = managed.pureCircuits;

export const CompiledFinancialProofContract: any = Contract ? CompiledContract.make(
  'FinancialProofContract',
  Contract,
).pipe(
  CompiledContract.withVacantWitnesses,
  CompiledContract.withCompiledFileAssets(zkConfigPath),
) : null;

