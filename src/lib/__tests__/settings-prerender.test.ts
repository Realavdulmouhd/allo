import { prerenderState, settingsStore } from '../settings';

// The web HTML is prerendered with default settings. If the first client
// render read saved settings instead, React would keep the HTML's stale
// styles, such as a switch drawn on while its setting is off.
jest.mock('@/lib/storage', () => ({
  kvStorage: {
    getItem: (key: string) =>
      key === 'allo.settings'
        ? JSON.stringify({
            state: {
              language: 'en',
              theme: 'dark',
              arabicDigits: false,
              haptics: false,
              grain: false,
              reciter: 'maher-muaiqly',
              onboarded: true,
              lastPage: 12,
            },
            version: 1,
          })
        : null,
    setItem: () => {},
    removeItem: () => {},
  },
}));

it('reads the saved settings on the client', () => {
  expect(settingsStore.getState()).toMatchObject({ haptics: false, lastPage: 12 });
});

it('prerenders with defaults, not with saved settings', () => {
  expect(prerenderState).toMatchObject({
    language: 'ar',
    theme: 'system',
    arabicDigits: true,
    haptics: true,
    grain: true,
    onboarded: true,
    lastPage: null,
  });
});
