import { getFirebaseClient } from '@/src/services/firebase/client';
import { getTerraConfig } from '@/src/services/config/env';
import type {
  ConservationInitiative,
  SustainabilityProject,
  JournalArticle,
  ContactSubmission,
} from '@/src/types/terra';
import { SEED_INITIATIVES } from '@/src/data/initiativesData';
import { SEED_PROJECTS } from '@/src/data/projectsData';
import { SEED_ARTICLES } from '@/src/data/articlesData';

export async function loadInitiatives(): Promise<ConservationInitiative[]> {
  const fb = await getFirebaseClient();
  if (!fb) {
    return SEED_INITIATIVES;
  }
  try {
    const { collection, getDocs, query, orderBy } = await import('firebase/firestore');
    const snap = await getDocs(query(collection(fb.db, 'initiatives'), orderBy('updatedAt', 'desc')));
    if (snap.empty) {
      return SEED_INITIATIVES;
    }
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ConservationInitiative, 'id'>) }));
  } catch {
    return SEED_INITIATIVES;
  }
}

export async function createInitiativeRecord(
  initiative: Omit<ConservationInitiative, 'id'>
): Promise<{ id: string; persistedRemotely: boolean }> {
  const fb = await getFirebaseClient();
  if (!fb) {
    return {
      id: `demo-init-${Date.now()}`,
      persistedRemotely: false,
    };
  }
  const { collection, addDoc, serverTimestamp } = await import('firebase/firestore');
  const ref = await addDoc(collection(fb.db, 'initiatives'), {
    ...initiative,
    createdAt: serverTimestamp(),
  });
  return { id: ref.id, persistedRemotely: true };
}

export async function deleteInitiativeRecord(id: string): Promise<boolean> {
  const fb = await getFirebaseClient();
  if (!fb) {
    return false;
  }
  const { deleteDoc, doc } = await import('firebase/firestore');
  await deleteDoc(doc(fb.db, 'initiatives', id));
  return true;
}

export async function loadProjects(): Promise<SustainabilityProject[]> {
  const fb = await getFirebaseClient();
  if (!fb) {
    return SEED_PROJECTS;
  }
  try {
    const { collection, getDocs, query, orderBy } = await import('firebase/firestore');
    const snap = await getDocs(query(collection(fb.db, 'projects'), orderBy('updatedAt', 'desc')));
    if (snap.empty) {
      return SEED_PROJECTS;
    }
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SustainabilityProject, 'id'>) }));
  } catch {
    return SEED_PROJECTS;
  }
}

export async function loadArticles(): Promise<JournalArticle[]> {
  const fb = await getFirebaseClient();
  if (!fb) {
    return SEED_ARTICLES;
  }
  try {
    const { collection, getDocs, query, orderBy } = await import('firebase/firestore');
    const snap = await getDocs(query(collection(fb.db, 'articles'), orderBy('publishedAt', 'desc')));
    if (snap.empty) {
      return SEED_ARTICLES;
    }
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<JournalArticle, 'id'>) }));
  } catch {
    return SEED_ARTICLES;
  }
}

export async function submitContactInquiry(
  payload: Omit<ContactSubmission, 'id' | 'submittedAt' | 'deliveryMode'>
): Promise<ContactSubmission> {
  const config = getTerraConfig();
  const fb = await getFirebaseClient();

  if (config.contactApiEndpoint) {
    const res = await fetch(config.contactApiEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error(`Contact endpoint returned status ${res.status}.`);
    }
    return {
      ...payload,
      id: `api-${Date.now()}`,
      submittedAt: new Date().toISOString(),
      deliveryMode: 'api-endpoint',
    };
  }

  if (fb) {
    const { collection, addDoc, serverTimestamp } = await import('firebase/firestore');
    const docRef = await addDoc(collection(fb.db, 'contact_submissions'), {
      ...payload,
      submittedAt: serverTimestamp(),
    });
    return {
      ...payload,
      id: docRef.id,
      submittedAt: new Date().toISOString(),
      deliveryMode: 'firestore',
    };
  }

  return {
    ...payload,
    id: `demo-msg-${Date.now()}`,
    submittedAt: new Date().toISOString(),
    deliveryMode: 'local-demo-preview',
  };
}
