import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('shows the greeting, starting count and all six produce items', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Hello World!' })).toBeInTheDocument();
  expect(screen.getByText('5')).toBeInTheDocument();
  expect(screen.getAllByRole('listitem')).toHaveLength(6);
});
