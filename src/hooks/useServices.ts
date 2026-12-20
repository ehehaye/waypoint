import { useCallback, useEffect, useState } from 'react';
import type { ServiceConfig } from '../types';
import { loadServices } from '../utils/config';

export function useServices() {
  const [services, setServices] = useState<ServiceConfig[]>([]);
  const [error, setError] = useState<string>();
  const [loading, setLoading] = useState(true);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let cancelled = false;

    loadServices()
      .then((config) => {
        if (!cancelled) {
          setServices(config);
          setError(undefined);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(err instanceof Error ? err.message : String(err));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [version]);

  const reload = useCallback(() => {
    setError(undefined);
    setLoading(true);
    setVersion((v) => v + 1);
  }, []);

  return { services, error, loading, reload };
}
