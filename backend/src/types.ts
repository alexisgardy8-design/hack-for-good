/**
 * Types placeholder - à compléter selon vos besoins
 */

export interface WalletInfo {
  // TODO: Define wallet info structure
}

export interface TransactionPayload {
  // TODO: Define transaction payload structure
}

export interface PreparedTransaction {
  // TODO: Define prepared transaction structure
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}
