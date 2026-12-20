import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TopBar } from './TopBar';

describe('TopBar', () => {
  it('renders brand and triggers refresh', async () => {
    const user = userEvent.setup();
    const onRefresh = vi.fn();
    render(<TopBar lan onLanChange={() => {}} onRefresh={onRefresh} />);

    expect(screen.getByRole('heading', { name: 'Waypoint' })).toBeInTheDocument();

    const refreshButton = screen.getByRole('button', { name: '刷新配置和状态' });
    expect(refreshButton).toHaveAttribute('data-spinning', 'false');

    await user.click(refreshButton);
    expect(onRefresh).toHaveBeenCalledOnce();
  });

  it('spins while refreshing', () => {
    render(<TopBar lan onLanChange={() => {}} onRefresh={() => {}} refreshing />);
    expect(screen.getByRole('button', { name: '刷新配置和状态' })).toHaveAttribute(
      'data-spinning',
      'true',
    );
  });
});
