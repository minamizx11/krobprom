"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const FAVORITES_KEY = "krobprom_favorite_tools_v1";
const RECENT_KEY = "krobprom_recent_tools_v1";
const PREFS_EVENT = "krobprom-tool-prefs-change";
const EMPTY_JSON = "[]";
const MAX_RECENT = 10;

function subscribePrefs(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(PREFS_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(PREFS_EVENT, handler);
  };
}

function readRawList(key: string): string {
  if (typeof window === "undefined") return EMPTY_JSON;
  try {
    return window.localStorage.getItem(key) ?? EMPTY_JSON;
  } catch {
    return EMPTY_JSON;
  }
}

function writeList(key: string, items: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
    window.dispatchEvent(new Event(PREFS_EVENT));
  } catch {
    // Ignore storage errors (private browsing / quota)
  }
}

function parseSlugList(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is string => typeof x === "string" && x.length > 0);
  } catch {
    return [];
  }
}

export function recordRecentTool(slug: string) {
  if (!slug) return;
  const current = parseSlugList(readRawList(RECENT_KEY));
  const next = [slug, ...current.filter((s) => s !== slug)].slice(0, MAX_RECENT);
  writeList(RECENT_KEY, next);
}

export function toggleFavoriteTool(slug: string): boolean {
  if (!slug) return false;
  const current = parseSlugList(readRawList(FAVORITES_KEY));
  const exists = current.includes(slug);
  const next = exists
    ? current.filter((s) => s !== slug)
    : [slug, ...current];
  writeList(FAVORITES_KEY, next);
  return !exists;
}

export function useToolPreferences() {
  const rawFavorites = useSyncExternalStore(
    subscribePrefs,
    () => readRawList(FAVORITES_KEY),
    () => EMPTY_JSON
  );

  const rawRecent = useSyncExternalStore(
    subscribePrefs,
    () => readRawList(RECENT_KEY),
    () => EMPTY_JSON
  );

  const favorites = useMemo(() => parseSlugList(rawFavorites), [rawFavorites]);
  const recent = useMemo(() => parseSlugList(rawRecent), [rawRecent]);

  const toggleFavorite = useCallback((slug: string) => {
    return toggleFavoriteTool(slug);
  }, []);

  const trackRecent = useCallback((slug: string) => {
    recordRecentTool(slug);
  }, []);

  const clearRecent = useCallback(() => {
    writeList(RECENT_KEY, []);
  }, []);

  return {
    favorites,
    recent,
    toggleFavorite,
    trackRecent,
    clearRecent,
  };
}
