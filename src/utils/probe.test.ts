import { describe, expect, it, vi } from 'vitest';
import { probeUrl } from './probe';

describe('probeUrl', () => {
  it('resolves true when the request succeeds', async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response(null)) as unknown as typeof fetch;

    await expect(probeUrl('http://192.0.2.11:5244', 3000, fetcher)).resolves.toBe(true);
    expect(fetcher).toHaveBeenCalledWith(
      'http://192.0.2.11:5244',
      expect.objectContaining({ mode: 'no-cors', cache: 'no-store' }),
    );
  });

  it('resolves false when the request fails', async () => {
    const fetcher = vi.fn().mockRejectedValue(new TypeError('Failed to fetch')) as unknown as typeof fetch;

    await expect(probeUrl('http://192.0.2.10:5244', 3000, fetcher)).resolves.toBe(false);
  });

  it('resolves false when the request times out', async () => {
    const fetcher = vi.fn((_input: RequestInfo | URL, init?: RequestInit) => {
      return new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
      });
    }) as unknown as typeof fetch;

    await expect(probeUrl('http://192.0.2.12:5244', 20, fetcher)).resolves.toBe(false);
  });
});
