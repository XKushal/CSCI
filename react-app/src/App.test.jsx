import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
test('renders the existing lesson and updates the click state', async () => {
  const user = userEvent.setup();
  render(<App />);
  expect(screen.getByRole('heading', { name: 'CSCI' })).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'click here' }));
  expect(screen.getByText('you clicked me')).toBeInTheDocument();
});
