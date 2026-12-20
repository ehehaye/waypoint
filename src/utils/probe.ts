import type { ResolvedService } from '../types';

export type ProbeStatus = 'checking' | 'online' | 'offline';

export const STATUS_LABELS: Record<ProbeStatus, string> = {
  checking: '检测中…',
  online: '连接正常',
  offline: '无法连接',
};

export function probeKey(service: Pick<ResolvedService, 'id' | 'url'>) {
  return `${service.id}|${service.url}`;
}

export async function probeUrl(
  url: string,
  timeoutMs = 3000,
  fetcher: typeof fetch = fetch,
): Promise<boolean> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    await fetcher(url, {
      mode: 'no-cors',
      cache: 'no-store',
      signal: controller.signal,
    });
    return true;
  } catch {
    return false;
  } finally {
    window.clearTimeout(timer);
  }
}
