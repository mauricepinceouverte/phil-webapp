import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { FakeDashboardShell } from '@/components/fake-dashboard-shell';

describe('FakeDashboardShell', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('shows the app launcher after a successful login', async () => {
    const user = userEvent.setup();

    render(<FakeDashboardShell />);

    await user.type(await screen.findByLabelText(/username/i), 'Avarrephil');
    await user.type(screen.getByLabelText(/^password$/i), 'concorde');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(await screen.findByRole('heading', { name: /good (morning|afternoon|evening), phil/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^quiz$/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^quiz$/i })).toBeInTheDocument();
  });

  it('opens the integrated manex a quiz from the quiz library', async () => {
    const user = userEvent.setup();

    render(<FakeDashboardShell />);

    await user.type(await screen.findByLabelText(/username/i), 'Avarrephil');
    await user.type(screen.getByLabelText(/^password$/i), 'concorde');
    await user.click(screen.getByRole('button', { name: /sign in/i }));
    await user.click(await screen.findByRole('button', { name: /^quiz$/i }));
    await user.click(screen.getByRole('button', { name: /open manex a quiz/i }));

    expect(await screen.findByRole('heading', { name: /manex a/i })).toBeInTheDocument();
    expect(screen.getByText(/administration et gestion/i)).toBeInTheDocument();
  });

  it('opens the integrated sgs quiz from the quiz library', async () => {
    const user = userEvent.setup();

    render(<FakeDashboardShell />);

    await user.type(await screen.findByLabelText(/username/i), 'Avarrephil');
    await user.type(screen.getByLabelText(/^password$/i), 'concorde');
    await user.click(screen.getByRole('button', { name: /sign in/i }));
    await user.click(await screen.findByRole('button', { name: /^quiz$/i }));
    await user.click(screen.getByRole('button', { name: /open sgs quiz/i }));

    expect(await screen.findByRole('heading', { name: /^sgs$/i })).toBeInTheDocument();
    expect(screen.getByText(/politique de sécurité et organisation/i)).toBeInTheDocument();
  });

  it('returns to the login screen after logout', async () => {
    const user = userEvent.setup();

    render(<FakeDashboardShell />);

    await user.type(await screen.findByLabelText(/username/i), 'Avarrephil');
    await user.type(screen.getByLabelText(/^password$/i), 'concorde');
    await user.click(screen.getByRole('button', { name: /sign in/i }));
    await user.click(await screen.findByRole('button', { name: /log out/i }));

    expect(await screen.findByRole('heading', { name: /phil's dashboard/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });
});
