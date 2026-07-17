/**
 * 1AM Wallet Integration Module
 * Built based on official 1AM developer specifications (https://1am.xyz/developers#quick-start)
 */

export interface InitialAPI {
  name: string;
  apiVersion: string;
  icon?: string;
  connect(network?: 'preprod' | 'preview' | 'local'): Promise<ConnectedAPI>;
  isInitialised(): Promise<boolean>;
}

export interface ConnectedAPI {
  getShieldedAddresses(): Promise<{ shieldedAddress: string }>;
  getUnshieldedAddress(): Promise<{ unshieldedAddress: string }>;
  getDustAddress(): Promise<{ dustAddress: string }>;
  getShieldedBalances(): Promise<Record<string, bigint>>;
  getUnshieldedBalances(): Promise<Record<string, bigint>>;
  getDustBalance(): Promise<{ balance: bigint; cap: bigint }>;
  getConfiguration(): Promise<{
    networkId: string;
    indexerUri: string;
    indexerWsUri: string;
    proverServerUri: string;
    substrateNodeUri: string;
  }>;
  getProvingProvider(zkConfigProvider: any): Promise<any>;
  getMidnightProvider(): Promise<any>;
  privateStateProvider: any;
}

/**
 * Detects the injected 1AM Midnight Browser Wallet with interval polling fallback
 */
export async function detect1AMWallet(timeoutMs = 5000): Promise<InitialAPI | null> {
  if (typeof window === 'undefined') return null;

  return new Promise((resolve) => {
    const win = window as any;
    const existing = win.midnight?.['1am'] || win.midnight?.lace;
    if (existing) {
      resolve(existing as InitialAPI);
      return;
    }

    let attempts = 0;
    const interval = setInterval(() => {
      const wallet = win.midnight?.['1am'] || win.midnight?.lace;
      if (wallet) {
        clearInterval(interval);
        resolve(wallet as InitialAPI);
      } else if (++attempts > timeoutMs / 100) {
        clearInterval(interval);
        resolve(null);
      }
    }, 100);
  });
}

export async function connect1AMWallet(network: 'preprod' | 'preview' | 'local' = 'preprod') {
  const initial = await detect1AMWallet();
  if (!initial) {
    throw new Error('1AM Midnight Wallet extension not detected in browser. Please install 1AM from 1am.xyz');
  }

  const connectedAPI = await initial.connect(network);
  const unshielded = await connectedAPI.getUnshieldedAddress();
  const shielded = await connectedAPI.getShieldedAddresses();
  const config = await connectedAPI.getConfiguration();

  return {
    connectedAPI,
    unshieldedAddress: unshielded.unshieldedAddress,
    shieldedAddress: shielded.shieldedAddress,
    config,
  };
}
