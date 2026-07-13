// Firebase configuration scaffold for Zera Bank.
// NOTE: This is intentionally left disconnected — no real credentials are set,
// and `initializeApp` is not called anywhere by default.
// To go live: fill in the env vars below and uncomment the initialization
// block in `lib/firebase-init.ts`.

export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? "",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? "",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? "",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? "",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? "",
};

export const FIRESTORE_COLLECTIONS = {
  users: "users",
  accounts: "accounts",
  transactions: "transactions",
  cards: "cards",
  beneficiaries: "beneficiaries",
  notifications: "notifications",
  loans: "loans",
  investments: "investments",
  supportTickets: "supportTickets",
  messages: "messages",
  admins: "admins",
  roles: "roles",
  settings: "settings",
} as const;
