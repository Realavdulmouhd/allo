import { fireEvent, render, screen } from '@testing-library/react-native';

import { Toggle } from '../Toggle';

jest.mock('@/lib/storage', () => ({
  kvStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
}));

it('flips and reports its state', async () => {
  const onChange = jest.fn();
  await render(<Toggle label="Touch feedback" value={false} onChange={onChange} />);
  const sw = screen.getByRole('switch', { name: 'Touch feedback' });
  expect(sw).not.toBeChecked();
  await fireEvent.press(sw);
  expect(onChange).toHaveBeenCalledWith(true);
});
