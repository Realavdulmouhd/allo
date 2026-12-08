import { settingsStore } from '../settings';

jest.mock('@/lib/storage', () => ({
  kvStorage: {
    getItem: (key: string) =>
      key === 'allo.settings'
        ? JSON.stringify({
            state: { language: 'ha', theme: 'dark', onboarded: true, reciter: 'maher-muaiqly' },
            version: 1,
          })
        : null,
    setItem: () => {},
    removeItem: () => {},
  },
}));

it('keeps the saved choices from version 1 and drops the onboarding flag', () => {
  const state = settingsStore.getState();
  expect(state).toMatchObject({ language: 'ha', theme: 'dark' });
  expect(state).not.toHaveProperty('onboarded');
});
