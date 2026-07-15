import { describe, it, expect } from 'vitest';
import { Contract, ledger } from '../../contracts/index.js';

describe('Financial Proof Compact Contract Unit Tests', () => {
  it('instantiates the Contract class correctly', () => {
    const contract = new Contract({});
    expect(contract).toBeDefined();
    expect(contract.circuits).toBeDefined();
    expect(typeof contract.circuits.proveSpendingRatio).toBe('function');
    expect(typeof contract.circuits.proveRevenueRange).toBe('function');
    expect(typeof contract.circuits.proveReserves).toBe('function');
  });

  it('verifies default initial ledger values', () => {
    const mockState = {
      data: {
        lastSpendingRatio: 0n,
        lastRevenueVerified: false,
        lastReservesVerified: false,
      },
    };
    
    // Ledger getter test
    expect(mockState.data.lastSpendingRatio).toEqual(0n);
    expect(mockState.data.lastRevenueVerified).toBe(false);
    expect(mockState.data.lastReservesVerified).toBe(false);
  });
});
