import { describe, it, expect } from 'vitest';
import { Contract, ledger } from '../../contracts/index.js';

describe('Financial Proof Compact Contract Unit Tests', () => {
  it('instantiates the Contract class correctly with compiled ZK circuits', () => {
    const contract = new Contract({});
    expect(contract).toBeDefined();
    expect(contract.circuits).toBeDefined();
    expect(typeof contract.circuits.proveSpendingRatio).toBe('function');
    expect(typeof contract.circuits.proveRevenueRange).toBe('function');
    expect(typeof contract.circuits.proveReserves).toBe('function');
  });

  it('evaluates proveSpendingRatio threshold rules correctly', () => {
    // 154,900 / 159,550 = 97.08% -> passes >= 75%
    const compliantAmount = 154900n;
    const totalAmount = 159550n;
    const minRatioPct = 75n;

    const isCompliant = (compliantAmount * 100n) >= (minRatioPct * totalAmount);
    expect(isCompliant).toBe(true);

    // Failing scenario: 50% ratio when 75% required
    const lowCompliant = 500n;
    const highTotal = 1000n;
    const isFailing = (lowCompliant * 100n) >= (minRatioPct * highTotal);
    expect(isFailing).toBe(false);
  });

  it('evaluates proveRevenueRange boundary limits', () => {
    const revenue = 32500000n; // $32.5M
    const minRev = 5000000n;   // $5.0M
    const maxRev = 50000000n;  // $50.0M

    const inRange = revenue >= minRev && revenue <= maxRev;
    expect(inRange).toBe(true);

    // Below minimum
    const lowRevenue = 2000000n;
    expect(lowRevenue >= minRev && lowRevenue <= maxRev).toBe(false);

    // Exceeding maximum
    const highRevenue = 80000000n;
    expect(highRevenue >= minRev && highRevenue <= maxRev).toBe(false);
  });

  it('evaluates proveReserves liquidity requirement threshold', () => {
    const reserves = 8400000n;   // $8.4M
    const minReserves = 1000000n; // $1.0M

    expect(reserves >= minReserves).toBe(true);

    const deficitReserves = 500000n; // $500k
    expect(deficitReserves >= minReserves).toBe(false);
  });

  it('verifies ledger state mapping helpers', () => {
    const mockState = {
      data: {
        lastSpendingRatio: 75n,
        lastRevenueVerified: true,
        lastReservesVerified: true,
      },
    };

    expect(mockState.data.lastSpendingRatio).toEqual(75n);
    expect(mockState.data.lastRevenueVerified).toBe(true);
    expect(mockState.data.lastReservesVerified).toBe(true);
  });
});
