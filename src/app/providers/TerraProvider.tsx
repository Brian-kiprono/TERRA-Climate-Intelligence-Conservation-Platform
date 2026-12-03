import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getTerraConfig, type TerraRuntimeConfig } from '@/src/services/config/env';
import { subscribeToAuth, signOutFromFirebase } from '@/src/services/auth/authService';
import { loadInitiatives, loadProjects, loadArticles } from '@/src/services/data/terraRepository';
import { SEED_INITIATIVES } from '@/src/data/initiativesData';
import { SEED_PROJECTS } from '@/src/data/projectsData';
import { SEED_ARTICLES } from '@/src/data/articlesData';
import type {
  ConservationInitiative,
  SustainabilityProject,
  JournalArticle,
  ContactSubmission,
  UserProfile,
} from '@/src/types/terra';

export interface ToastMessage {
  id: string;
  tone: 'success' | 'info' | 'warning' | 'error';
  title: string;
  detail?: string;
}

interface TerraContextValue {
  config: TerraRuntimeConfig;
  initiatives: ConservationInitiative[];
  projects: SustainabilityProject[];
  articles: JournalArticle[];
  contactInbox: ContactSubmission[];
  user: UserProfile | null;
  demoPreviewActive: boolean;
  savedInitiatives: string[];
  savedProjects: string[];
  savedArticles: string[];
  completedActions: string[];
  toasts: ToastMessage[];
  showToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
  toggleSavedInitiative: (slug: string) => void;
  toggleSavedProject: (slug: string) => void;
  toggleSavedArticle: (slug: string) => void;
  toggleCompletedAction: (actionId: string) => void;
  addInitiative: (item: ConservationInitiative) => void;
  removeInitiative: (id: string) => void;
  addProject: (item: SustainabilityProject) => void;
  removeProject: (id: string) => void;
  addArticle: (item: JournalArticle) => void;
  removeArticle: (id: string) => void;
  recordContactSubmission: (submission: ContactSubmission) => void;
  toggleDemoPreview: (active: boolean) => void;
  signOut: () => Promise<void>;
}

const TerraContext = createContext<TerraContextValue | null>(null);

export function TerraProvider({ children }: { children: React.ReactNode }) {
  const config = getTerraConfig();

  const [initiatives, setInitiatives] = useState<ConservationInitiative[]>(SEED_INITIATIVES);
  const [projects, setProjects] = useState<SustainabilityProject[]>(SEED_PROJECTS);
  const [articles, setArticles] = useState<JournalArticle[]>(SEED_ARTICLES);
  const [contactInbox, setContactInbox] = useState<ContactSubmission[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [demoPreviewActive, setDemoPreviewActive] = useState(false);

  const [savedInitiatives, setSavedInitiatives] = useState<string[]>(['temperate-watershed-corridor']);
  const [savedProjects, setSavedProjects] = useState<string[]>(['prairie-pollinator-solar']);
  const [savedArticles, setSavedArticles] = useState<string[]>(['why-old-growth-watersheds-regulate-heat']);
  const [completedActions, setCompletedActions] = useState<string[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 4500);
    },
    [dismissToast]
  );

  useEffect(() => {
    let active = true;
    if (config.firebaseConfigured) {
      void Promise.all([loadInitiatives(), loadProjects(), loadArticles()]).then(
        ([loadedInit, loadedProj, loadedArt]) => {
          if (!active) return;
          setInitiatives(loadedInit);
          setProjects(loadedProj);
          setArticles(loadedArt);
        }
      );
    }
    const unsub = subscribeToAuth((nextUser) => {
      if (!active) return;
      setUser(nextUser);
      if (nextUser) {
        setSavedInitiatives(nextUser.savedInitiativeSlugs);
        setSavedProjects(nextUser.savedProjectSlugs);
        setSavedArticles(nextUser.savedArticleSlugs);
        setCompletedActions(nextUser.completedActionIds);
      }
    });
    return () => {
      active = false;
      unsub();
    };
  }, [config.firebaseConfigured]);

  const toggleSavedInitiative = useCallback(
    (slug: string) => {
      setSavedInitiatives((prev) => {
        const exists = prev.includes(slug);
        const next = exists ? prev.filter((item) => item !== slug) : [...prev, slug];
        showToast({
          tone: 'info',
          title: exists ? 'Removed from saved initiatives' : 'Saved initiative to reading list',
          detail: config.firebaseConfigured
            ? undefined
            : 'Stored in local browser session (Demonstration Mode).',
        });
        return next;
      });
    },
    [config.firebaseConfigured, showToast]
  );

  const toggleSavedProject = useCallback(
    (slug: string) => {
      setSavedProjects((prev) => {
        const exists = prev.includes(slug);
        const next = exists ? prev.filter((item) => item !== slug) : [...prev, slug];
        showToast({
          tone: 'info',
          title: exists ? 'Removed from saved projects' : 'Saved sustainability project',
        });
        return next;
      });
    },
    [showToast]
  );

  const toggleSavedArticle = useCallback(
    (slug: string) => {
      setSavedArticles((prev) => {
        const exists = prev.includes(slug);
        const next = exists ? prev.filter((item) => item !== slug) : [...prev, slug];
        showToast({
          tone: 'info',
          title: exists ? 'Removed article bookmark' : 'Bookmarked journal story',
        });
        return next;
      });
    },
    [showToast]
  );

  const toggleCompletedAction = useCallback((actionId: string) => {
    setCompletedActions((prev) =>
      prev.includes(actionId) ? prev.filter((item) => item !== actionId) : [...prev, actionId]
    );
  }, []);

  const addInitiative = useCallback((item: ConservationInitiative) => {
    setInitiatives((prev) => [item, ...prev]);
  }, []);

  const removeInitiative = useCallback((id: string) => {
    setInitiatives((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addProject = useCallback((item: SustainabilityProject) => {
    setProjects((prev) => [item, ...prev]);
  }, []);

  const removeProject = useCallback((id: string) => {
    setProjects((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addArticle = useCallback((item: JournalArticle) => {
    setArticles((prev) => [item, ...prev]);
  }, []);

  const removeArticle = useCallback((id: string) => {
    setArticles((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const recordContactSubmission = useCallback((submission: ContactSubmission) => {
    setContactInbox((prev) => [submission, ...prev]);
  }, []);

  const toggleDemoPreview = useCallback(
    (active: boolean) => {
      setDemoPreviewActive(active);
      showToast({
        tone: 'info',
        title: active ? 'Local Reader Preview enabled' : 'Local Reader Preview exited',
        detail: 'Note: Local preview does not perform real authentication or grant backend permissions.',
      });
    },
    [showToast]
  );

  const signOut = useCallback(async () => {
    await signOutFromFirebase();
    setDemoPreviewActive(false);
    setUser(null);
    showToast({ tone: 'info', title: 'Signed out' });
  }, [showToast]);

  return (
    <TerraContext.Provider
      value={{
        config,
        initiatives,
        projects,
        articles,
        contactInbox,
        user,
        demoPreviewActive,
        savedInitiatives,
        savedProjects,
        savedArticles,
        completedActions,
        toasts,
        showToast,
        dismissToast,
        toggleSavedInitiative,
        toggleSavedProject,
        toggleSavedArticle,
        toggleCompletedAction,
        addInitiative,
        removeInitiative,
        addProject,
        removeProject,
        addArticle,
        removeArticle,
        recordContactSubmission,
        toggleDemoPreview,
        signOut,
      }}
    >
      {children}
    </TerraContext.Provider>
  );
}

export function useTerra() {
  const ctx = useContext(TerraContext);
  if (!ctx) {
    throw new Error('useTerra must be used inside TerraProvider');
  }
  return ctx;
}
