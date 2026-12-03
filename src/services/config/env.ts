import type { OperatingMode } from '@/src/types/terra';

export interface TerraRuntimeConfig {
  operatingMode: OperatingMode;
  firebaseConfigured: boolean;
  firebaseConfig: {
    apiKey: string;
    authDomain: string;
    projectId: string;
    storageBucket: string;
    messagingSenderId: string;
    appId: string;
  };
  mapStyleUrl: string;
  contactEmail: string;
  contactApiEndpoint: string;
  enableLiveClimateAdapters: boolean;
}

function readEnv(key: string): string {
  const env = import.meta.env as Record<string, string | boolean | undefined>;
  const val = env[key];
  return typeof val === 'string' ? val.trim() : '';
}

export function getTerraConfig(): TerraRuntimeConfig {
  const apiKey = readEnv('VITE_FIREBASE_API_KEY');
  const authDomain = readEnv('VITE_FIREBASE_AUTH_DOMAIN');
  const projectId = readEnv('VITE_FIREBASE_PROJECT_ID');
  const storageBucket = readEnv('VITE_FIREBASE_STORAGE_BUCKET');
  const messagingSenderId = readEnv('VITE_FIREBASE_MESSAGING_SENDER_ID');
  const appId = readEnv('VITE_FIREBASE_APP_ID');

  const firebaseConfigured = Boolean(apiKey && authDomain && projectId && appId);

  return {
    operatingMode: firebaseConfigured ? 'firebase-connected' : 'local-demo',
    firebaseConfigured,
    firebaseConfig: {
      apiKey,
      authDomain,
      projectId,
      storageBucket,
      messagingSenderId,
      appId,
    },
    mapStyleUrl: readEnv('VITE_MAP_STYLE_URL'),
    contactEmail: readEnv('VITE_CONTACT_EMAIL') || 'editorial@terra-climate.example',
    contactApiEndpoint: readEnv('VITE_CONTACT_API_ENDPOINT'),
    enableLiveClimateAdapters: readEnv('VITE_ENABLE_LIVE_CLIMATE_ADAPTERS') !== 'false',
  };
}
