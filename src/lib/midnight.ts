/**
 * Canonical 1AM Wallet Session & Midnight Provider Integration
 * Built according to 1am-wallet skill reference specifications
 */

export interface ConnectedSession {
  api: any;
  config: {
    networkId: string;
    indexerUri: string;
    indexerWsUri: string;
    proverServerUri: string;
    substrateNodeUri: string;
  };
  unshieldedAddress: string;
  shieldedAddress?: string;
}

// Hex Encoding Helpers (§3)
export function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export function fromHex(hex: string): Uint8Array {
  const normalized = hex.startsWith('0x') ? hex.slice(2) : hex;
  if (normalized.length % 2 !== 0) throw new Error('Invalid hex string formatting');
  const bytes = new Uint8Array(normalized.length / 2);
  for (let i = 0; i < normalized.length; i += 2) {
    bytes[i / 2] = parseInt(normalized.slice(i, i + 2), 16);
  }
  return bytes;
}

/**
 * Creates connected 1AM Midnight DApp session with dust-free transaction flow (§3).
 */
export async function createConnectedSession(api: any): Promise<ConnectedSession> {
  const [config, unshieldedRes, shieldedRes] = await Promise.all([
    api.getConfiguration(),
    api.getUnshieldedAddress(),
    api.getShieldedAddresses(),
  ]);

  return {
    api,
    config,
    unshieldedAddress: unshieldedRes.unshieldedAddress,
    shieldedAddress: shieldedRes.shieldedAddress,
  };
}
