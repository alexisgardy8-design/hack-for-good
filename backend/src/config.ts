/**
 * Configuration placeholder
 * TODO: Load from environment variables
 */

export const config = {
  // XRPL Network
  xrplNetwork: process.env.XRPL_NETWORK || '',
  
  // Server
  port: process.env.PORT || 3001,
  
  // Wallet
  walletSeed: process.env.WALLET_SEED || '',
  
  // Other config...
};
