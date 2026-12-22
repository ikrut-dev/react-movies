import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

afterEach(() => vi.unstubAllGlobals());

test('loads the movie list and handles an empty result', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ json: async () => ({ Search: [] }) }));
  render(<App />);
  expect(await screen.findByText('Nothing found')).toBeInTheDocument();
});
