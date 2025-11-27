/**
 * Transaction utilities
 * ONLY file with implementation: prepareTransaction function
 */

import { Client } from 'xrpl';

export interface PreparedTransaction {
  tx_blob?: string;
  hash?: string;
  [key: string]: any;
}

/**
 * Prepare a transaction using XRPL client autofill
 * @param client - XRPL Client instance (must be connected)
 * @param payload - Transaction object to prepare
 * @returns Prepared transaction ready to be signed
 * 
 * Usage example:
 * const prepared = await prepareTransaction(client, {
 *   TransactionType: 'Payment',
 *   Account: 'rXXX...',
 *   Destination: 'rYYY...',
 *   Amount: '1000000'
 * });
 */
export async function prepareTransaction(
  client: Client,
  payload: any
): Promise<PreparedTransaction> {
  // Use XRPL client's autofill to prepare the transaction
  // This adds fields like Fee, Sequence, LastLedgerSequence, etc.
  const prepared = await client.autofill(payload);
  
  return prepared;
}
