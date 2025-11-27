# 🔷 XRPL App - Squelette

Squelette d'application XRPL en TypeScript.
Structure de base sans implémentation (sauf `transaction.ts` avec fonction `prepareTransaction`).

## 📁 Structure

```
├── backend/
│   ├── src/
│   │   ├── wallet.ts          # Vide - fonctions déclarées seulement
│   │   ├── transaction.ts     # ✅ SEUL avec code : prepareTransaction()
│   │   ├── types.ts           # Interfaces placeholder
│   │   ├── index.ts           # Structure API Express vide
│   │   └── config.ts          # Placeholders env vars
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.tsx            # Squelette React minimal
│   │   ├── index.tsx          # Entry point
│   │   ├── types.ts           # Vide
│   │   └── services/api.ts    # Fonctions déclarées vides
│   └── package.json
└── README.md
```

## 🎯 Fichier clé : transaction.ts

Le **seul fichier avec implémentation** est `backend/src/transaction.ts` :

```typescript
export async function prepareTransaction(
  client: Client,
  payload: any
): Promise<PreparedTransaction>
```

Cette fonction utilise `client.autofill()` pour préparer une transaction XRPL.
Elle **ne signe pas** et **ne soumet pas** la transaction.

## 📖 Usage de prepareTransaction

```typescript
import { Client } from 'xrpl';
import { prepareTransaction } from './transaction';

const client = new Client('wss://s.altnet.rippletest.net:51233');
await client.connect();

const prepared = await prepareTransaction(client, {
  TransactionType: 'Payment',
  Account: 'rXXX...',
  Destination: 'rYYY...',
  Amount: '1000000'
});

// prepared contient maintenant la transaction avec Fee, Sequence, etc.
// Vous pouvez ensuite la signer et la soumettre selon vos besoins
```

## 🚀 Installation

```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

## 📝 TODO

Tous les autres fichiers sont des **squelettes** à compléter :

- ✅ `transaction.ts` - Implémenté (prepareTransaction)
- ❌ `wallet.ts` - À implémenter
- ❌ `index.ts` - À implémenter (routes API)
- ❌ `config.ts` - À configurer
- ❌ `App.tsx` - À développer (UI)
- ❌ `services/api.ts` - À implémenter (appels API)

## 🔧 Prochaines étapes

1. Implémenter les fonctions wallet (création, chargement)
2. Implémenter les routes API dans index.ts
3. Implémenter la signature et soumission de transactions
4. Construire l'interface utilisateur React
5. Connecter frontend et backend

---

<<<<<<< HEAD
### Faucets

- xrpl.org faucet: https://xrpl.org/xrp-testnet-faucet.html

### Public Servers

- xrpl.org: https://xrpl.org/public-servers.html

Testnet WSS required for xrpl.js: `wss://s.altnet.rippletest.net:51233/`

### GemWallet

- https://gemwallet.app/

### XUMM

- https://xumm.app/

### EVM Sidechain

- Explorer: https://evm-poa-sidechain.peersyst.tech/
- Bridge: https://witness-evm-sidechain.peersyst.tech/
- RPC: https://rpc-evm-poa-sidechain.peersyst.tech/
- Chain ID: 1440002
- Currency: XRP



test
=======
**Note** : Ce projet est un squelette. Seule la fonction `prepareTransaction` est implémentée pour vous permettre de préparer des transactions XRPL facilement.
>>>>>>> 5319dd4 (template)
