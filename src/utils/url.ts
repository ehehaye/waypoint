import type { ResolvedService, ServiceConfig } from '../types';

export function hostOf(url: string) {
  try {
    const { hostname, port } = new URL(url);
    return port ? `${hostname}:${port}` : hostname;
  } catch {
    return url;
  }
}

export function resolveServiceUrl(service: ServiceConfig, lan: boolean) {
  return (!lan && service.wan) || service.lan;
}

export function resolveServices(services: ServiceConfig[], lan: boolean): ResolvedService[] {
  return services.map((service) => ({
    ...service,
    url: resolveServiceUrl(service, lan),
  }));
}
