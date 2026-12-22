import { useEffect, useState } from 'react';
import type { WarRecord } from '../types/history';
import type { CommanderProfile } from '../data/commanders';
import type { CountryHistoryRecord } from '../data/worldCountriesHistory';

let warsCache: WarRecord[] | null = null;
let warsPromise: Promise<WarRecord[]> | null = null;

export function loadAllWars(): Promise<WarRecord[]> {
  if (warsCache) return Promise.resolve(warsCache);
  if (!warsPromise) {
    warsPromise = import('../data/wars').then((m) => {
      warsCache = m.ALL_WARS;
      return m.ALL_WARS;
    });
  }
  return warsPromise;
}

export function getCachedWars(): WarRecord[] | null {
  return warsCache;
}

let commandersCache: CommanderProfile[] | null = null;
let commandersPromise: Promise<CommanderProfile[]> | null = null;

export function loadCommanders(): Promise<CommanderProfile[]> {
  if (commandersCache) return Promise.resolve(commandersCache);
  if (!commandersPromise) {
    commandersPromise = import('../data/commanders').then((m) => {
      commandersCache = m.HISTORICAL_COMMANDERS;
      return m.HISTORICAL_COMMANDERS;
    });
  }
  return commandersPromise;
}

export function getCachedCommanders(): CommanderProfile[] | null {
  return commandersCache;
}

export interface CountriesDataBundle {
  list: CountryHistoryRecord[];
  byId: Record<string, CountryHistoryRecord>;
}

let countriesCache: CountriesDataBundle | null = null;
let countriesPromise: Promise<CountriesDataBundle> | null = null;

export function loadCountries(): Promise<CountriesDataBundle> {
  if (countriesCache) return Promise.resolve(countriesCache);
  if (!countriesPromise) {
    countriesPromise = import('../data/worldCountriesHistory').then((m) => {
      countriesCache = {
        list: m.WORLD_COUNTRIES_HISTORY,
        byId: m.COUNTRY_BY_ID,
      };
      return countriesCache;
    });
  }
  return countriesPromise;
}

export function getCachedCountries(): CountriesDataBundle | null {
  return countriesCache;
}

/**
 * Loads a heavy dataset asynchronously after first paint (via requestIdleCallback)
 * so the initial view renders immediately without blocking on multi-megabyte chunks.
 */
export function useIdleDataset<T>(
  getCached: () => T | null,
  loader: () => Promise<T>,
  fallback: T
): T {
  const [data, setData] = useState<T>(() => getCached() ?? fallback);

  useEffect(() => {
    const existing = getCached();
    if (existing) {
      setData(existing);
      return;
    }

    let cancelled = false;
    const run = () => {
      loader().then((loaded) => {
        if (!cancelled) setData(loaded);
      });
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(run, { timeout: 600 });
      return () => {
        cancelled = true;
        win.cancelIdleCallback?.(id);
      };
    }

    const timer = window.setTimeout(run, 80);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [getCached, loader]);

  return data;
}
