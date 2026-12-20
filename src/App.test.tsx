import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';

vi.mock('antd', () => ({
  QRCode: ({ value }: { value: string }) => <div data-testid="qr" data-value={value} />,
}));

const config = [
  {
    id: 'openlist',
    label: 'OpenList',
    lan: 'http://192.0.2.11:5244',
    wan: 'http://service.example.com:5244',
  },
  {
    id: 'player',
    label: 'Player',
    lan: 'http://192.0.2.151:5001',
  },
];

function mockFetchOk() {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => config }),
  );
}

beforeEach(mockFetchOk);

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('App', () => {
  it('loads services and switches between LAN and WAN urls', async () => {
    const user = userEvent.setup();
    render(<App />);

    const link = await screen.findByRole('link', { name: /192\.0\.2\.11:5244/ });
    expect(link).toHaveAttribute('href', 'http://192.0.2.11:5244');

    await user.click(screen.getByRole('button', { name: '外网' }));

    const wanLink = await screen.findByRole('link', { name: /service\.example\.com:5244/ });
    expect(wanLink).toHaveAttribute('href', 'http://service.example.com:5244');
    expect(screen.getByTestId('qr')).toHaveAttribute('data-value', 'http://service.example.com:5244');
  });

  it('switches selected service', async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findByRole('heading', { name: 'OpenList' });

    await user.click(screen.getByRole('button', { name: /Player/ }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Player' })).toBeTruthy();
    });
    expect(screen.getByRole('link', { name: /192\.0\.2\.151:5001/ })).toHaveAttribute(
      'href',
      'http://192.0.2.151:5001',
    );
    expect(screen.getByTestId('qr')).toHaveAttribute('data-value', 'http://192.0.2.151:5001');
  });

  it('probes services and shows connectivity status', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn((input: RequestInfo | URL) => {
        if (input === './config.json') {
          return Promise.resolve({ ok: true, status: 200, json: async () => config });
        }
        if (String(input).includes('192.0.2.151')) {
          return Promise.reject(new TypeError('Failed to fetch'));
        }
        return Promise.resolve({ ok: true, status: 200 });
      }),
    );
    const user = userEvent.setup();
    render(<App />);

    expect(await screen.findByText('连接正常')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Player/ }));

    expect(await screen.findByText('无法连接')).toBeInTheDocument();
  });

  it('reloads config and re-probes when refreshing', async () => {
    let configVersion = 0;
    let probeCalls = 0;
    vi.stubGlobal(
      'fetch',
      vi.fn((input: RequestInfo | URL) => {
        if (input === './config.json') {
          configVersion += 1;
          const current = [
            { ...config[0], label: configVersion === 1 ? 'OpenList' : 'OpenList v2' },
            config[1],
          ];
          return Promise.resolve({ ok: true, status: 200, json: async () => current });
        }
        probeCalls += 1;
        return Promise.resolve({ ok: true, status: 200 });
      }),
    );
    const user = userEvent.setup();
    render(<App />);

    await screen.findByRole('heading', { name: 'OpenList' });
    expect(configVersion).toBe(1);
    const callsBefore = probeCalls;

    await user.click(screen.getByRole('button', { name: '刷新配置和状态' }));

    expect(await screen.findByRole('heading', { name: 'OpenList v2' })).toBeInTheDocument();
    expect(configVersion).toBe(2);
    expect(probeCalls).toBeGreaterThanOrEqual(callsBefore + 2);
  });

  it('shows an error when config loading fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false, status: 404, json: async () => ({}) }),
    );
    render(<App />);

    expect(await screen.findByRole('alert')).toHaveTextContent('HTTP 404');
  });
});
