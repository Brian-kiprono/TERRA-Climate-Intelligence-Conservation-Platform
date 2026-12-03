import type { FirebaseApp } from 'firebase/app';
import type { Auth } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';
import type { FirebaseStorage } from 'firebase/storage';
import { getTerraConfig } from '@/src/services/config/env';

export interface FirebaseClientBundle {
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
  storage: FirebaseStorage;
}

let cachedBundle: FirebaseClientBundle | null = null;

export async function getFirebaseClient(): Promise<FirebaseClientBundle | null> {
  const config = getTerraConfig();
  if (!config.firebaseConfigured) {
    return null;
  }

  if (cachedBundle) {
    return cachedBundle;
  }

  const [{ initializeApp, getApps }, { getAuth }, { getFirestore }, { getStorage }] =
    await Promise.all([
      import('firebase/app'),
      import('firebase/auth'),
      import('firebase/firestore'),
      import('firebase/storage'),
    ]);

  const app = getApps().length > 0 ? getApps()[0] : initializeApp(config.firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);
  const storage = getStorage(app);

  cachedBundle = { app, auth, db, storage };
  return cachedBundle;
}
