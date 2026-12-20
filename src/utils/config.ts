import type { ServiceConfig } from '../types';

export async function loadServices(fetcher: typeof fetch = fetch): Promise<ServiceConfig[]> {
  const response = await fetcher('./config.json');
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const config: unknown = await response.json();
  if (!Array.isArray(config)) throw new Error('配置格式错误');
  return config as ServiceConfig[];
}
