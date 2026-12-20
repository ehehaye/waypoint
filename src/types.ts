export interface ServiceConfig {
  id: string;
  label: string;
  lan: string;
  wan?: string;
}

export interface ResolvedService extends ServiceConfig {
  url: string;
}
