import { launchAction, needsRestart } from '../direction';

it('restarts only when the text direction changes', () => {
  expect(needsRestart('ar', 'en')).toBe(true);
  expect(needsRestart('en', 'ar')).toBe(true);
  expect(needsRestart('ha', 'ar')).toBe(true);
  expect(needsRestart('en', 'ha')).toBe(false);
  expect(needsRestart('ha', 'en')).toBe(false);
});

describe('launchAction', () => {
  const now = 1_000_000;

  it('does nothing when the layout already matches', () => {
    expect(launchAction({ mismatch: false, lastAutoRestart: null, now })).toBe('none');
    expect(launchAction({ mismatch: false, lastAutoRestart: now - 1000, now })).toBe('none');
  });

  it('restarts once on a mismatch', () => {
    expect(launchAction({ mismatch: true, lastAutoRestart: null, now })).toBe('restart');
  });

  it('gives up when the last automatic restart did not fix it', () => {
    expect(launchAction({ mismatch: true, lastAutoRestart: now - 5000, now })).toBe('give-up');
  });

  it('restarts again when the earlier attempt is old', () => {
    expect(launchAction({ mismatch: true, lastAutoRestart: now - 10 * 60_000, now })).toBe(
      'restart',
    );
  });
});
