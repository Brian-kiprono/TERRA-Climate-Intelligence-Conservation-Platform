import type { User } from 'firebase/auth';
import { getFirebaseClient } from '@/src/services/firebase/client';
import type { UserProfile, UserRole } from '@/src/types/terra';

export function subscribeToAuth(
  onUserChange: (user: UserProfile | null) => void
): () => void {
  let active = true;
  let unsubscribeInner: (() => void) | null = null;

  void (async () => {
    const fb = await getFirebaseClient();
    if (!active) return;
    if (!fb) {
      onUserChange(null);
      return;
    }

    const [{ onAuthStateChanged }, { doc, getDoc }] = await Promise.all([
      import('firebase/auth'),
      import('firebase/firestore'),
    ]);

    if (!active) return;

    unsubscribeInner = onAuthStateChanged(fb.auth, async (firebaseUser: User | null) => {
      if (!firebaseUser) {
        onUserChange(null);
        return;
      }

      let role: UserRole = 'member';
      let savedInitiativeSlugs: string[] = [];
      let savedProjectSlugs: string[] = [];
      let savedArticleSlugs: string[] = [];
      let completedActionIds: string[] = [];

      try {
        const tokenResult = await firebaseUser.getIdTokenResult();
        if (tokenResult.claims.admin === true) {
          role = 'admin';
        } else if (tokenResult.claims.editor === true) {
          role = 'editor';
        }

        const profileSnap = await getDoc(doc(fb.db, 'users', firebaseUser.uid));
        if (profileSnap.exists()) {
          const data = profileSnap.data() as Partial<UserProfile>;
          savedInitiativeSlugs = Array.isArray(data.savedInitiativeSlugs)
            ? data.savedInitiativeSlugs
            : [];
          savedProjectSlugs = Array.isArray(data.savedProjectSlugs) ? data.savedProjectSlugs : [];
          savedArticleSlugs = Array.isArray(data.savedArticleSlugs) ? data.savedArticleSlugs : [];
          completedActionIds = Array.isArray(data.completedActionIds)
            ? data.completedActionIds
            : [];
        }
      } catch {
        // Non-blocking fallback to default member profile
      }

      onUserChange({
        uid: firebaseUser.uid,
        displayName: firebaseUser.displayName || 'TERRA Member',
        email: firebaseUser.email || '',
        role,
        mode: 'firebase-connected',
        savedInitiativeSlugs,
        savedProjectSlugs,
        savedArticleSlugs,
        completedActionIds,
      });
    });
  })();

  return () => {
    active = false;
    if (unsubscribeInner) {
      unsubscribeInner();
    }
  };
}

export async function signInWithFirebase(email: string, password: string): Promise<void> {
  const fb = await getFirebaseClient();
  if (!fb) {
    throw new Error('Firebase Authentication is not configured in this environment.');
  }
  const { signInWithEmailAndPassword } = await import('firebase/auth');
  await signInWithEmailAndPassword(fb.auth, email, password);
}

export async function registerWithFirebase(
  email: string,
  password: string,
  displayName: string
): Promise<void> {
  const fb = await getFirebaseClient();
  if (!fb) {
    throw new Error('Firebase Authentication is not configured in this environment.');
  }
  const [{ createUserWithEmailAndPassword, updateProfile }, { doc, setDoc }] = await Promise.all([
    import('firebase/auth'),
    import('firebase/firestore'),
  ]);
  const cred = await createUserWithEmailAndPassword(fb.auth, email, password);
  if (displayName) {
    await updateProfile(cred.user, { displayName });
  }
  await setDoc(doc(fb.db, 'users', cred.user.uid), {
    displayName,
    email,
    savedInitiativeSlugs: [],
    savedProjectSlugs: [],
    savedArticleSlugs: [],
    completedActionIds: [],
    createdAt: new Date().toISOString(),
  });
}

export async function requestPasswordReset(email: string): Promise<void> {
  const fb = await getFirebaseClient();
  if (!fb) {
    throw new Error('Firebase Authentication is not configured in this environment.');
  }
  const { sendPasswordResetEmail } = await import('firebase/auth');
  await sendPasswordResetEmail(fb.auth, email);
}

export async function signOutFromFirebase(): Promise<void> {
  const fb = await getFirebaseClient();
  if (!fb) {
    return;
  }
  const { signOut } = await import('firebase/auth');
  await signOut(fb.auth);
}
