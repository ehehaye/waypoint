import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ResolvedService } from '../types';
import { probeKey, probeUrl, type ProbeStatus } from '../utils/probe';

export function useServiceStatuses(services: ResolvedService[]) {
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let cancelled = false;

    for (const service of services) {
      const key = probeKey(service);
      probeUrl(service.url).then((online) => {
        if (!cancelled) {
          setResults((prev) => ({ ...prev, [key]: online }));
        }
      });
    }

    return () => {
      cancelled = true;
    };
  }, [services, version]);

  const refresh = useCallback(() => {
    setResults({});
    setVersion((v) => v + 1);
  }, []);

  const statuses = useMemo(() => {
    const map: Record<string, ProbeStatus> = {};
    for (const service of services) {
      const key = probeKey(service);
      const result = results[key];
      map[key] = result === undefined ? 'checking' : result ? 'online' : 'offline';
    }
    return map;
  }, [services, results]);

  return { statuses, refresh };
}
