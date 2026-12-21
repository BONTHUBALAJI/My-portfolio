import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { fetchGitHubSyncBundle, type GitHubSyncBundle } from '@/services/github';

interface GitHubContextValue {
  data: GitHubSyncBundle | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

const GitHubContext = createContext<GitHubContextValue | undefined>(undefined);

export function GitHubProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<GitHubSyncBundle | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (force = false) => {
    setLoading(true);
    setError(null);
    try {
      const bundle = await fetchGitHubSyncBundle(force);
      setData(bundle);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to sync repositories from GitHub.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load(false);
  }, [load]);

  const refresh = useCallback(async () => {
    await load(true);
  }, [load]);

  return (
    <GitHubContext.Provider value={{ data, loading, error, refresh }}>
      {children}
    </GitHubContext.Provider>
  );
}

export function useGitHubData() {
  const ctx = useContext(GitHubContext);
  if (!ctx) throw new Error('useGitHubData must be used inside GitHubProvider');
  return ctx;
}
