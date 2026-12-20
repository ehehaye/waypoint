import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { NetToggle } from './NetToggle';

describe('NetToggle', () => {
  it('marks the current mode button as pressed', () => {
    const { container } = render(<NetToggle lan onChange={() => {}} />);

    expect(screen.getByRole('button', { name: '内网' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: '外网' })).toHaveAttribute('aria-pressed', 'false');
    expect(container.querySelector('.net-toggle')).toHaveAttribute('data-mode', 'lan');
  });

  it('calls onChange with the selected mode', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<NetToggle lan onChange={onChange} />);

    await user.click(screen.getByRole('button', { name: '外网' }));

    expect(onChange).toHaveBeenCalledWith(false);
  });
});
