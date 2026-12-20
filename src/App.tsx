import { useCallback, useMemo, useState } from 'react';
import { ServiceDetail } from './components/ServiceDetail';
import { ServiceList } from './components/ServiceList';
import { TopBar } from './components/TopBar';
import { useServiceStatuses } from './hooks/useServiceStatuses';
import { useServices } from './hooks/useServices';
import { isLan } from './utils/net';
import { probeKey } from './utils/probe';
import { resolveServices } from './utils/url';
import './App.css';

function App() {
  const [lan, setLan] = useState(isLan);
  const [selectedId, setSelectedId] = useState<string>();
  const { services, error, loading, reload: reloadServices } = useServices();

  const resolved = useMemo(() => resolveServices(services, lan), [services, lan]);
  const hasDualNetwork = services.some((service) => service.wan);
  const active = resolved.find((service) => service.id === selectedId) ?? resolved[0];
  const { statuses, refresh: refreshStatuses } = useServiceStatuses(resolved);

  const refreshing = loading || Object.values(statuses).some((status) => status === 'checking');

  const handleRefresh = useCallback(() => {
    reloadServices();
    refreshStatuses();
  }, [reloadServices, refreshStatuses]);

  return (
    <div className="page">
      <TopBar
        lan={lan}
        onLanChange={setLan}
        onRefresh={handleRefresh}
        refreshing={refreshing}
        showNetToggle={hasDualNetwork}
      />
      <main className="workspace">
        <ServiceList
          services={resolved}
          selectedId={active?.id}
          statuses={statuses}
          onSelect={setSelectedId}
        />
        <ServiceDetail
          key={active?.id}
          service={active}
          status={active ? statuses[probeKey(active)] : undefined}
          error={error}
        />
      </main>
    </div>
  );
}

export default App;
