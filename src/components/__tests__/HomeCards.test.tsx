import { fireEvent, render, screen } from '@testing-library/react-native';

import { settingsStore } from '@/lib/settings';
import { ContinueCard } from '../ContinueCard';
import { StreakCard } from '../StreakCard';

jest.mock('@/lib/storage', () => ({
  kvStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
}));
const mockPush = jest.fn();
jest.mock('expo-router', () => ({ useRouter: () => ({ push: mockPush }) }));

beforeEach(() => mockPush.mockClear());

it('asks to start reading on first launch and opens page one', async () => {
  settingsStore.setState({ lastPage: null });
  await render(<ContinueCard />);
  expect(screen.getByText('Al-Fatihah')).toBeOnTheScreen();
  await fireEvent.press(screen.getByRole('button', { name: /^Start reading/ }));
  expect(mockPush).toHaveBeenCalledWith('/page/1');
});

it('continues from the last page read', async () => {
  settingsStore.setState({ lastPage: 50 });
  await render(<ContinueCard />);
  expect(screen.getByText('Page 50')).toBeOnTheScreen();
  await fireEvent.press(screen.getByRole('button', { name: /^Continue reading/ }));
  expect(mockPush).toHaveBeenCalledWith('/page/50');
});

it('shows the prompt instead of a zero streak', async () => {
  await render(<StreakCard today={new Date(2026, 11, 8)} />);
  expect(screen.getByText('Read one page today to start')).toBeOnTheScreen();
  expect(screen.queryByText('0')).toBeNull();
});

it('marks today, counting the week from Saturday', async () => {
  // 8 December 2026 is a Tuesday: the fourth day after Saturday.
  await render(<StreakCard today={new Date(2026, 11, 8)} />);
  expect(screen.getByText('Tue')).toHaveStyle({ fontFamily: 'Inter_700Bold' });
  expect(screen.getByTestId('streak-today')).toBeOnTheScreen();
});
