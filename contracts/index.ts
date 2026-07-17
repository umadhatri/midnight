import { CompiledContract } from '@midnight-ntwrk/midnight-js-protocol/compact-js';
import path from 'path';
import { createRequire } from 'module';

export const zkConfigPath = path.resolve(process.cwd(), 'contracts/managed/financial-proof');
const managedContractPath = path.resolve(zkConfigPath, 'contract/index.js');

function loadManaged() {
  try {
    const req = createRequire(import.meta.url);
    return req(managedContractPath);
  } catch {
    return eval('require')(managedContractPath);
  }
}

const managed = typeof window === 'undefined' ? loadManaged() : {};

export const Contract = managed.Contract;
export const ledger = managed.ledger;
export const pureCircuits = managed.pureCircuits;

export const CompiledFinancialProofContract: any = Contract
  ? CompiledContract.make('FinancialProofContract', Contract).pipe(
      CompiledContract.withVacantWitnesses,
      CompiledContract.withCompiledFileAssets(zkConfigPath)
    )
  : null;
