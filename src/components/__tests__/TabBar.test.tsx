import { fireEvent, render, screen } from '@testing-library/react-native';
import type { BottomTabBarProps } from 'expo-router/tabs';

import { TabBar } from '../TabBar';

jest.mock('@/lib/storage', () => ({
  kvStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
}));

const names = ['index', 'hifz', 'listen', 'progress'];
const titles = ['Mushaf', 'Hifz', 'Listen', 'Progress'];

function props(index: number, navigateToTab = jest.fn()) {
  return {
    state: { index, routes: names.map((name) => ({ key: `${name}-k`, name })) },
    descriptors: Object.fromEntries(
      names.map((n, i) => [`${n}-k`, { options: { title: titles[i] } }]),
    ),
    emitter: { emit: () => ({ defaultPrevented: false }) },
    navigateToTab,
    insets: { top: 0, bottom: 0, start: 0, end: 0 },
  } as unknown as BottomTabBarProps;
}

it('lists the four sections in order, the first at the start side', async () => {
  await render(<TabBar {...props(0)} />);
  expect(screen.getAllByRole('tab').map((t) => t.props.accessibilityLabel)).toEqual(titles);
  expect(screen.getByRole('tab', { name: 'Mushaf' })).toBeSelected();
  expect(screen.getByRole('tab', { name: 'Hifz' })).not.toBeSelected();
});

it('moves to a tab when pressed', async () => {
  const go = jest.fn();
  await render(<TabBar {...props(0, go)} />);
  await fireEvent.press(screen.getByRole('tab', { name: 'Listen' }));
  expect(go).toHaveBeenCalledWith('listen-k');
});
