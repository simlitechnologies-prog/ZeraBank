// Firebase service initializers.
// These are written and ready to use, but are NOT called automatically.
// Call `getFirebaseApp()` once real credentials exist in `firebaseConfig`.

import { firebaseConfig } from "./firebase";
import type { FirebaseApp } from "firebase/app";
import type { Auth } from "firebase/auth";
import type { Firestore } from "firebase/firestore";
import type { FirebaseStorage } from "firebase/storage";

let app: FirebaseApp | undefined;
let authInstance: Auth | undefined;
let dbInstance: Firestore | undefined;
let storageInstance: FirebaseStorage | undefined;

export function isFirebaseConfigured(): boolean {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
}

export async function getFirebaseApp(): Promise<FirebaseApp> {
  if (!isFirebaseConfigured()) {
    throw new Error(
      "Firebase is not configured yet. Add NEXT_PUBLIC_FIREBASE_* env vars to connect."
    );
  }
  if (!app) {
    const { initializeApp, getApps } = await import("firebase/app");
    app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  }
  return app;
}

export async function getFirebaseAuth(): Promise<Auth> {
  if (!authInstance) {
    const { getAuth } = await import("firebase/auth");
    authInstance = getAuth(await getFirebaseApp());
  }
  return authInstance;
}

export async function getFirebaseDb(): Promise<Firestore> {
  if (!dbInstance) {
    const { getFirestore } = await import("firebase/firestore");
    dbInstance = getFirestore(await getFirebaseApp());
  }
  return dbInstance;
}

export async function getFirebaseStorage(): Promise<FirebaseStorage> {
  if (!storageInstance) {
    const { getStorage } = await import("firebase/storage");
    storageInstance = getStorage(await getFirebaseApp());
  }
  return storageInstance;
}
