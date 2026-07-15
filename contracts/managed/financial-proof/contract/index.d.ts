import type * as __compactRuntime from '@midnight-ntwrk/compact-runtime';

export type Witnesses<PS> = {
}

export type ImpureCircuits<PS> = {
  proveSpendingRatio(context: __compactRuntime.CircuitContext<PS>,
                     compliantAmount_0: bigint,
                     totalAmount_0: bigint,
                     minRatioPct_0: bigint): __compactRuntime.CircuitResults<PS, boolean>;
  proveRevenueRange(context: __compactRuntime.CircuitContext<PS>,
                    revenue_0: bigint,
                    minRev_0: bigint,
                    maxRev_0: bigint): __compactRuntime.CircuitResults<PS, boolean>;
  proveReserves(context: __compactRuntime.CircuitContext<PS>,
                reserves_0: bigint,
                minReserves_0: bigint): __compactRuntime.CircuitResults<PS, boolean>;
}

export type ProvableCircuits<PS> = {
  proveSpendingRatio(context: __compactRuntime.CircuitContext<PS>,
                     compliantAmount_0: bigint,
                     totalAmount_0: bigint,
                     minRatioPct_0: bigint): __compactRuntime.CircuitResults<PS, boolean>;
  proveRevenueRange(context: __compactRuntime.CircuitContext<PS>,
                    revenue_0: bigint,
                    minRev_0: bigint,
                    maxRev_0: bigint): __compactRuntime.CircuitResults<PS, boolean>;
  proveReserves(context: __compactRuntime.CircuitContext<PS>,
                reserves_0: bigint,
                minReserves_0: bigint): __compactRuntime.CircuitResults<PS, boolean>;
}

export type PureCircuits = {
}

export type Circuits<PS> = {
  proveSpendingRatio(context: __compactRuntime.CircuitContext<PS>,
                     compliantAmount_0: bigint,
                     totalAmount_0: bigint,
                     minRatioPct_0: bigint): __compactRuntime.CircuitResults<PS, boolean>;
  proveRevenueRange(context: __compactRuntime.CircuitContext<PS>,
                    revenue_0: bigint,
                    minRev_0: bigint,
                    maxRev_0: bigint): __compactRuntime.CircuitResults<PS, boolean>;
  proveReserves(context: __compactRuntime.CircuitContext<PS>,
                reserves_0: bigint,
                minReserves_0: bigint): __compactRuntime.CircuitResults<PS, boolean>;
}

export type Ledger = {
  readonly lastSpendingRatio: bigint;
  readonly lastRevenueVerified: boolean;
  readonly lastReservesVerified: boolean;
}

export type ContractReferenceLocations = any;

export declare const contractReferenceLocations : ContractReferenceLocations;

export declare class Contract<PS = any, W extends Witnesses<PS> = Witnesses<PS>> {
  witnesses: W;
  circuits: Circuits<PS>;
  impureCircuits: ImpureCircuits<PS>;
  provableCircuits: ProvableCircuits<PS>;
  constructor(witnesses: W);
  initialState(context: __compactRuntime.ConstructorContext<PS>): __compactRuntime.ConstructorResult<PS>;
}

export declare function ledger(state: __compactRuntime.StateValue | __compactRuntime.ChargedState): Ledger;
export declare const pureCircuits: PureCircuits;
