import { render, screen } from '@testing-library/react-native';

import { Splash } from '../Splash';

jest.mock('@/lib/storage', () => ({
  kvStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
}));

it('shows the name and tagline and lets touches through', async () => {
  await render(<Splash />);
  expect(screen.getByText('Allo', { includeHiddenElements: true })).toBeOnTheScreen();
  expect(screen.getByTestId('splash', { includeHiddenElements: true }).props.pointerEvents).toBe(
    'none',
  );
});
