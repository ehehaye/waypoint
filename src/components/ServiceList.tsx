import type { ResolvedService } from '../types';
import { probeKey, STATUS_LABELS, type ProbeStatus } from '../utils/probe';
import { hostOf } from '../utils/url';

const TONES = ['violet', 'blue', 'teal', 'amber', 'rose'];

interface ServiceListProps {
  services: ResolvedService[];
  selectedId?: string;
  statuses?: Record<string, ProbeStatus>;
  onSelect: (id: string) => void;
}

export function ServiceList({ services, selectedId, statuses, onSelect }: ServiceListProps) {
  return (
    <nav className="service-list" aria-label="服务列表">
      {services.map((service, index) => {
        const selected = service.id === selectedId;
        const status = statuses?.[probeKey(service)] ?? 'checking';
        return (
          <button
            key={service.id}
            type="button"
            className="service-item"
            data-tone={TONES[index % TONES.length]}
            aria-current={selected ? 'true' : undefined}
            onClick={() => onSelect(service.id)}
          >
            <span className="service-badge" aria-hidden="true">
              {service.label.slice(0, 1).toUpperCase()}
              <span
                className="status-dot"
                data-status={status}
                title={STATUS_LABELS[status]}
                aria-hidden="true"
              />
            </span>
            <span className="service-copy">
              <span className="service-name">{service.label}</span>
              <span className="service-host">{hostOf(service.url)}</span>
            </span>
          </button>
        );
      })}
    </nav>
  );
}
