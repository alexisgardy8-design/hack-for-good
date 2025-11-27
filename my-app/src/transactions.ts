import { Payment, xrpToDrops } from "xrpl";
import { TxnOptions } from "./types";
import { getXrplClient } from "./xrpl-client";

type SimplePayment = Omit<Payment, "TransactionType" | "Account">;

const client = getXrplClient();

export const sendPayment = async (props: SimplePayment, { wallet }: TxnOptions) => {
  // Prepare the transaction
  const transaction: Payment = {
    ...props,
    TransactionType: "Payment",
    Account: wallet.address,
  };

  // Update automatically important fields
  const prepared = await client.autofill(transaction);
  
  // Sign the transaction with the Wallet
  const signed = wallet.sign(prepared);
  
  // Submit to the Ledger and wait for validation
  const result = await client.submitAndWait(signed.tx_blob);
  
  return result;
};
