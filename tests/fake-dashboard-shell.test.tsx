import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { FakeDashboardShell } from '@/components/fake-dashboard-shell';

describe('FakeDashboardShell', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('shows the welcome dashboard after a successful login', async () => {
    const user = userEvent.setup();

    render(<FakeDashboardShell />);

    await user.type(await screen.findByLabelText(/username/i), 'Avarrephil');
    await user.type(screen.getByLabelText(/password/i), 'concorde');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(await screen.findByRole('heading', { name: /welcome to phil’s web app/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /quiz/i })).toBeInTheDocument();
  });

  it('returns to the login screen after logout', async () => {
    const user = userEvent.setup();

    render(<FakeDashboardShell />);

    await user.type(await screen.findByLabelText(/username/i), 'Avarrephil');
    await user.type(screen.getByLabelText(/password/i), 'concorde');
    await user.click(screen.getByRole('button', { name: /sign in/i }));
    await user.click(await screen.findByRole('button', { name: /logout/i }));

    expect(await screen.findByRole('heading', { name: /phil’s web app/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });
});
