import * as __compactRuntime from '@midnight-ntwrk/compact-runtime';
__compactRuntime.checkRuntimeVersion('0.16.0');

const _descriptor_0 = __compactRuntime.CompactTypeBoolean;

const _descriptor_1 = new __compactRuntime.CompactTypeUnsignedInteger(18446744073709551615n, 8);

const _descriptor_2 = new __compactRuntime.CompactTypeBytes(32);

class _Either_0 {
  alignment() {
    return _descriptor_0.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment()));
  }
  fromValue(value_0) {
    return {
      is_left: _descriptor_0.fromValue(value_0),
      left: _descriptor_2.fromValue(value_0),
      right: _descriptor_2.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_0.toValue(value_0.is_left).concat(_descriptor_2.toValue(value_0.left).concat(_descriptor_2.toValue(value_0.right)));
  }
}

const _descriptor_3 = new _Either_0();

const _descriptor_4 = new __compactRuntime.CompactTypeUnsignedInteger(340282366920938463463374607431768211455n, 16);

class _ContractAddress_0 {
  alignment() {
    return _descriptor_2.alignment();
  }
  fromValue(value_0) {
    return {
      bytes: _descriptor_2.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_2.toValue(value_0.bytes);
  }
}

const _descriptor_5 = new _ContractAddress_0();

const _descriptor_6 = new __compactRuntime.CompactTypeUnsignedInteger(255n, 1);

export class Contract {
  witnesses;
  constructor(...args_0) {
    if (args_0.length !== 1) {
      throw new __compactRuntime.CompactError(`Contract constructor: expected 1 argument, received ${args_0.length}`);
    }
    const witnesses_0 = args_0[0];
    if (typeof(witnesses_0) !== 'object') {
      throw new __compactRuntime.CompactError('first (witnesses) argument to Contract constructor is not an object');
    }
    this.witnesses = witnesses_0;
    this.circuits = {
      proveSpendingRatio: (...args_1) => {
        if (args_1.length !== 4) {
          throw new __compactRuntime.CompactError(`proveSpendingRatio: expected 4 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const compliantAmount_0 = args_1[1];
        const totalAmount_0 = args_1[2];
        const minRatioPct_0 = args_1[3];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.currentQueryContext != undefined)) {
          __compactRuntime.typeError('proveSpendingRatio',
                                     'argument 1 (as invoked from Typescript)',
                                     'financial-proof.compact line 7 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(typeof(compliantAmount_0) === 'bigint' && compliantAmount_0 >= 0n && compliantAmount_0 <= 18446744073709551615n)) {
          __compactRuntime.typeError('proveSpendingRatio',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'financial-proof.compact line 7 char 1',
                                     'Uint<0..18446744073709551616>',
                                     compliantAmount_0)
        }
        if (!(typeof(totalAmount_0) === 'bigint' && totalAmount_0 >= 0n && totalAmount_0 <= 18446744073709551615n)) {
          __compactRuntime.typeError('proveSpendingRatio',
                                     'argument 2 (argument 3 as invoked from Typescript)',
                                     'financial-proof.compact line 7 char 1',
                                     'Uint<0..18446744073709551616>',
                                     totalAmount_0)
        }
        if (!(typeof(minRatioPct_0) === 'bigint' && minRatioPct_0 >= 0n && minRatioPct_0 <= 18446744073709551615n)) {
          __compactRuntime.typeError('proveSpendingRatio',
                                     'argument 3 (argument 4 as invoked from Typescript)',
                                     'financial-proof.compact line 7 char 1',
                                     'Uint<0..18446744073709551616>',
                                     minRatioPct_0)
        }
        const context = { ...contextOrig_0, gasCost: __compactRuntime.emptyRunningCost() };
        const partialProofData = {
          input: {
            value: _descriptor_1.toValue(compliantAmount_0).concat(_descriptor_1.toValue(totalAmount_0).concat(_descriptor_1.toValue(minRatioPct_0))),
            alignment: _descriptor_1.alignment().concat(_descriptor_1.alignment().concat(_descriptor_1.alignment()))
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = this._proveSpendingRatio_0(context,
                                                    partialProofData,
                                                    compliantAmount_0,
                                                    totalAmount_0,
                                                    minRatioPct_0);
        partialProofData.output = { value: _descriptor_0.toValue(result_0), alignment: _descriptor_0.alignment() };
        return { result: result_0, context: context, proofData: partialProofData, gasCost: context.gasCost };
      },
      proveRevenueRange: (...args_1) => {
        if (args_1.length !== 4) {
          throw new __compactRuntime.CompactError(`proveRevenueRange: expected 4 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const revenue_0 = args_1[1];
        const minRev_0 = args_1[2];
        const maxRev_0 = args_1[3];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.currentQueryContext != undefined)) {
          __compactRuntime.typeError('proveRevenueRange',
                                     'argument 1 (as invoked from Typescript)',
                                     'financial-proof.compact line 15 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(typeof(revenue_0) === 'bigint' && revenue_0 >= 0n && revenue_0 <= 18446744073709551615n)) {
          __compactRuntime.typeError('proveRevenueRange',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'financial-proof.compact line 15 char 1',
                                     'Uint<0..18446744073709551616>',
                                     revenue_0)
        }
        if (!(typeof(minRev_0) === 'bigint' && minRev_0 >= 0n && minRev_0 <= 18446744073709551615n)) {
          __compactRuntime.typeError('proveRevenueRange',
                                     'argument 2 (argument 3 as invoked from Typescript)',
                                     'financial-proof.compact line 15 char 1',
                                     'Uint<0..18446744073709551616>',
                                     minRev_0)
        }
        if (!(typeof(maxRev_0) === 'bigint' && maxRev_0 >= 0n && maxRev_0 <= 18446744073709551615n)) {
          __compactRuntime.typeError('proveRevenueRange',
                                     'argument 3 (argument 4 as invoked from Typescript)',
                                     'financial-proof.compact line 15 char 1',
                                     'Uint<0..18446744073709551616>',
                                     maxRev_0)
        }
        const context = { ...contextOrig_0, gasCost: __compactRuntime.emptyRunningCost() };
        const partialProofData = {
          input: {
            value: _descriptor_1.toValue(revenue_0).concat(_descriptor_1.toValue(minRev_0).concat(_descriptor_1.toValue(maxRev_0))),
            alignment: _descriptor_1.alignment().concat(_descriptor_1.alignment().concat(_descriptor_1.alignment()))
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = this._proveRevenueRange_0(context,
                                                   partialProofData,
                                                   revenue_0,
                                                   minRev_0,
                                                   maxRev_0);
        partialProofData.output = { value: _descriptor_0.toValue(result_0), alignment: _descriptor_0.alignment() };
        return { result: result_0, context: context, proofData: partialProofData, gasCost: context.gasCost };
      },
      proveReserves: (...args_1) => {
        if (args_1.length !== 3) {
          throw new __compactRuntime.CompactError(`proveReserves: expected 3 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const reserves_0 = args_1[1];
        const minReserves_0 = args_1[2];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.currentQueryContext != undefined)) {
          __compactRuntime.typeError('proveReserves',
                                     'argument 1 (as invoked from Typescript)',
                                     'financial-proof.compact line 23 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(typeof(reserves_0) === 'bigint' && reserves_0 >= 0n && reserves_0 <= 18446744073709551615n)) {
          __compactRuntime.typeError('proveReserves',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'financial-proof.compact line 23 char 1',
                                     'Uint<0..18446744073709551616>',
                                     reserves_0)
        }
        if (!(typeof(minReserves_0) === 'bigint' && minReserves_0 >= 0n && minReserves_0 <= 18446744073709551615n)) {
          __compactRuntime.typeError('proveReserves',
                                     'argument 2 (argument 3 as invoked from Typescript)',
                                     'financial-proof.compact line 23 char 1',
                                     'Uint<0..18446744073709551616>',
                                     minReserves_0)
        }
        const context = { ...contextOrig_0, gasCost: __compactRuntime.emptyRunningCost() };
        const partialProofData = {
          input: {
            value: _descriptor_1.toValue(reserves_0).concat(_descriptor_1.toValue(minReserves_0)),
            alignment: _descriptor_1.alignment().concat(_descriptor_1.alignment())
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = this._proveReserves_0(context,
                                               partialProofData,
                                               reserves_0,
                                               minReserves_0);
        partialProofData.output = { value: _descriptor_0.toValue(result_0), alignment: _descriptor_0.alignment() };
        return { result: result_0, context: context, proofData: partialProofData, gasCost: context.gasCost };
      }
    };
    this.impureCircuits = {
      proveSpendingRatio: this.circuits.proveSpendingRatio,
      proveRevenueRange: this.circuits.proveRevenueRange,
      proveReserves: this.circuits.proveReserves
    };
    this.provableCircuits = {
      proveSpendingRatio: this.circuits.proveSpendingRatio,
      proveRevenueRange: this.circuits.proveRevenueRange,
      proveReserves: this.circuits.proveReserves
    };
  }
  initialState(...args_0) {
    if (args_0.length !== 1) {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 1 argument (as invoked from Typescript), received ${args_0.length}`);
    }
    const constructorContext_0 = args_0[0];
    if (typeof(constructorContext_0) !== 'object') {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 'constructorContext' in argument 1 (as invoked from Typescript) to be an object`);
    }
    if (!('initialZswapLocalState' in constructorContext_0)) {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 'initialZswapLocalState' in argument 1 (as invoked from Typescript)`);
    }
    if (typeof(constructorContext_0.initialZswapLocalState) !== 'object') {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 'initialZswapLocalState' in argument 1 (as invoked from Typescript) to be an object`);
    }
    const state_0 = new __compactRuntime.ContractState();
    let stateValue_0 = __compactRuntime.StateValue.newArray();
    stateValue_0 = stateValue_0.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_0 = stateValue_0.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_0 = stateValue_0.arrayPush(__compactRuntime.StateValue.newNull());
    state_0.data = new __compactRuntime.ChargedState(stateValue_0);
    state_0.setOperation('proveSpendingRatio', new __compactRuntime.ContractOperation());
    state_0.setOperation('proveRevenueRange', new __compactRuntime.ContractOperation());
    state_0.setOperation('proveReserves', new __compactRuntime.ContractOperation());
    const context = __compactRuntime.createCircuitContext(__compactRuntime.dummyContractAddress(), constructorContext_0.initialZswapLocalState.coinPublicKey, state_0.data, constructorContext_0.initialPrivateState);
    const partialProofData = {
      input: { value: [], alignment: [] },
      output: undefined,
      publicTranscript: [],
      privateTranscriptOutputs: []
    };
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_6.toValue(0n),
                                                                                              alignment: _descriptor_6.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(0n),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_6.toValue(1n),
                                                                                              alignment: _descriptor_6.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(false),
                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_6.toValue(2n),
                                                                                              alignment: _descriptor_6.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(false),
                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } }]);
    state_0.data = new __compactRuntime.ChargedState(context.currentQueryContext.state.state);
    return {
      currentContractState: state_0,
      currentPrivateState: context.currentPrivateState,
      currentZswapLocalState: context.currentZswapLocalState
    }
  }
  _proveSpendingRatio_0(context,
                        partialProofData,
                        compliantAmount_0,
                        totalAmount_0,
                        minRatioPct_0)
  {
    __compactRuntime.assert(totalAmount_0 > 0n,
                            'Total amount must be greater than zero');
    let t_0;
    const isCompliant_0 = (t_0 = compliantAmount_0 * 100n,
                           t_0 >= minRatioPct_0 * totalAmount_0);
    __compactRuntime.assert(isCompliant_0,
                            'Spending ratio does not meet required compliance threshold');
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_6.toValue(0n),
                                                                                              alignment: _descriptor_6.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(minRatioPct_0),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } }]);
    return isCompliant_0;
  }
  _proveRevenueRange_0(context, partialProofData, revenue_0, minRev_0, maxRev_0)
  {
    __compactRuntime.assert(maxRev_0 >= minRev_0,
                            'Maximum revenue bound must be greater than or equal to minimum bound');
    const inRange_0 = revenue_0 >= minRev_0 && revenue_0 <= maxRev_0;
    __compactRuntime.assert(inRange_0,
                            'Revenue is outside the required compliance bounds');
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_6.toValue(1n),
                                                                                              alignment: _descriptor_6.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(inRange_0),
                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } }]);
    return inRange_0;
  }
  _proveReserves_0(context, partialProofData, reserves_0, minReserves_0) {
    const isSufficient_0 = reserves_0 >= minReserves_0;
    __compactRuntime.assert(isSufficient_0,
                            'Cash reserves are below required minimum threshold');
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_6.toValue(2n),
                                                                                              alignment: _descriptor_6.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(isSufficient_0),
                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } }]);
    return isSufficient_0;
  }
}
export function ledger(stateOrChargedState) {
  const state = stateOrChargedState instanceof __compactRuntime.StateValue ? stateOrChargedState : stateOrChargedState.state;
  const chargedState = stateOrChargedState instanceof __compactRuntime.StateValue ? new __compactRuntime.ChargedState(stateOrChargedState) : stateOrChargedState;
  const context = {
    currentQueryContext: new __compactRuntime.QueryContext(chargedState, __compactRuntime.dummyContractAddress()),
    costModel: __compactRuntime.CostModel.initialCostModel()
  };
  const partialProofData = {
    input: { value: [], alignment: [] },
    output: undefined,
    publicTranscript: [],
    privateTranscriptOutputs: []
  };
  return {
    get lastSpendingRatio() {
      return _descriptor_1.fromValue(__compactRuntime.queryLedgerState(context,
                                                                       partialProofData,
                                                                       [
                                                                        { dup: { n: 0 } },
                                                                        { idx: { cached: false,
                                                                                 pushPath: false,
                                                                                 path: [
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_6.toValue(0n),
                                                                                                   alignment: _descriptor_6.alignment() } }] } },
                                                                        { popeq: { cached: false,
                                                                                   result: undefined } }]).value);
    },
    get lastRevenueVerified() {
      return _descriptor_0.fromValue(__compactRuntime.queryLedgerState(context,
                                                                       partialProofData,
                                                                       [
                                                                        { dup: { n: 0 } },
                                                                        { idx: { cached: false,
                                                                                 pushPath: false,
                                                                                 path: [
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_6.toValue(1n),
                                                                                                   alignment: _descriptor_6.alignment() } }] } },
                                                                        { popeq: { cached: false,
                                                                                   result: undefined } }]).value);
    },
    get lastReservesVerified() {
      return _descriptor_0.fromValue(__compactRuntime.queryLedgerState(context,
                                                                       partialProofData,
                                                                       [
                                                                        { dup: { n: 0 } },
                                                                        { idx: { cached: false,
                                                                                 pushPath: false,
                                                                                 path: [
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_6.toValue(2n),
                                                                                                   alignment: _descriptor_6.alignment() } }] } },
                                                                        { popeq: { cached: false,
                                                                                   result: undefined } }]).value);
    }
  };
}
const _emptyContext = {
  currentQueryContext: new __compactRuntime.QueryContext(new __compactRuntime.ContractState().data, __compactRuntime.dummyContractAddress())
};
const _dummyContract = new Contract({ });
export const pureCircuits = {};
export const contractReferenceLocations =
  { tag: 'publicLedgerArray', indices: { } };
//# sourceMappingURL=index.js.map
