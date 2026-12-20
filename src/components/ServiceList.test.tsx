import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { ResolvedService } from '../types';
import { ServiceList } from './ServiceList';

const services: ResolvedService[] = [
  { id: 'openlist', label: 'OpenList', lan: 'http://192.0.2.11:5244', url: 'http://192.0.2.11:5244' },
  { id: 'player', label: 'Player', lan: 'http://192.0.2.151:5001', url: 'http://192.0.2.151:5001' },
];

describe('ServiceList', () => {
  it('renders services with host, status and active state', () => {
    render(
      <ServiceList
        services={services}
        selectedId="player"
        statuses={{
          'openlist|http://192.0.2.11:5244': 'online',
          'player|http://192.0.2.151:5001': 'offline',
        }}
        onSelect={() => {}}
      />,
    );

    const items = screen.getAllByRole('button');
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent('OpenList');
    expect(items[0]).toHaveTextContent('192.0.2.11:5244');
    expect(items[0]).not.toHaveAttribute('aria-current');
    expect(items[0].querySelector('.status-dot')).toHaveAttribute('data-status', 'online');
    expect(items[1]).toHaveTextContent('Player');
    expect(items[1]).toHaveAttribute('aria-current', 'true');
    expect(items[1].querySelector('.status-dot')).toHaveAttribute('data-status', 'offline');
  });

  it('calls onSelect with the clicked service id', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<ServiceList services={services} selectedId="openlist" onSelect={onSelect} />);

    await user.click(screen.getByRole('button', { name: /Player/ }));

    expect(onSelect).toHaveBeenCalledWith('player');
  });
});
