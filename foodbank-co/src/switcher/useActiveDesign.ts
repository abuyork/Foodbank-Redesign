import { useCallback, useState } from 'react';
import { defaultDesignKey, designRegistry } from './registry';

const STORAGE_KEY = 'fb_active_design';
const QUERY_PARAM = 'design';

function isValidKey(key: string | null): key is string {
  return !!key && designRegistry.some((d) => d.key === key);
}

function readInitialKey(): string {
  const fromQuery = new URLSearchParams(window.location.search).get(QUERY_PARAM);
  if (isValidKey(fromQuery)) return fromQuery;

  const fromStorage = window.localStorage.getItem(STORAGE_KEY);
  if (isValidKey(fromStorage)) return fromStorage;

  return defaultDesignKey;
}

export function useActiveDesign() {
  const [activeKey, setActiveKeyState] = useState<string>(readInitialKey);

  const setActiveKey = useCallback((key: string) => {
    if (!isValidKey(key)) return;
    setActiveKeyState(key);
    window.localStorage.setItem(STORAGE_KEY, key);

    const url = new URL(window.location.href);
    url.searchParams.set(QUERY_PARAM, key);
    window.history.replaceState(null, '', url);
  }, []);

  return { activeKey, setActiveKey };
}
