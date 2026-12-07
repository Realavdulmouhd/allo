import type { StateStorage } from 'zustand/middleware';

const hasWindow = typeof window !== 'undefined';

// Static rendering runs without a window, so fall back to no-op storage there.
export const kvStorage: StateStorage = {
  getItem: (key) => (hasWindow ? window.localStorage.getItem(key) : null),
  setItem: (key, value) => {
    if (hasWindow) window.localStorage.setItem(key, value);
  },
  removeItem: (key) => {
    if (hasWindow) window.localStorage.removeItem(key);
  },
};
