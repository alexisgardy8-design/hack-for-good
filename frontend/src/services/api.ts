/**
 * API service - skeleton only
 * TODO: Implement API calls
 */

const API_BASE = 'http://localhost:3001/api';

export async function getStatus() {
  // TODO: Implement status check
  return fetch(`${API_BASE}/status`).then(r => r.json());
}

export async function createWallet() {
  // TODO: Implement wallet creation
}

export async function sendPayment(_payload: any) {
  // TODO: Implement payment sending
}

export async function getBalance(_address: string) {
  // TODO: Implement balance check
}
