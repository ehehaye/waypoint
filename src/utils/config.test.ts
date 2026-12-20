import { describe, expect, it, vi } from 'vitest';
import { loadServices } from './config';

const config = [{ id: 'openlist', label: 'OpenList', lan: 'http://192.0.2.11:5244' }];

describe('loadServices', () => {
  it('loads and returns the service list', async () => {
    const fetcher = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => config,
    }) as unknown as typeof fetch;

    await expect(loadServices(fetcher)).resolves.toEqual(config);
    expect(fetcher).toHaveBeenCalledWith('./config.json');
  });

  it('throws on a non-ok response', async () => {
    const fetcher = vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
      json: async () => ({}),
    }) as unknown as typeof fetch;

    await expect(loadServices(fetcher)).rejects.toThrow('HTTP 404');
  });

  it('throws when the config is not an array', async () => {
    const fetcher = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ services: [] }),
    }) as unknown as typeof fetch;

    await expect(loadServices(fetcher)).rejects.toThrow('配置格式错误');
  });
});
