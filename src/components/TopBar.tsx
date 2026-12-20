import logo from '../assets/logo.svg';
import { NetToggle } from './NetToggle';
import { RefreshIcon } from './icons';

interface TopBarProps {
  lan: boolean;
  onLanChange: (lan: boolean) => void;
  onRefresh: () => void;
  refreshing?: boolean;
}

export function TopBar({ lan, onLanChange, onRefresh, refreshing = false }: TopBarProps) {
  return (
    <header className="topbar">
      <div className="brand">
        <img src={logo} className="brand-mark" alt="" />
        <div className="brand-copy">
          <h1>Waypoint</h1>
          <p>家庭服务入口</p>
        </div>
      </div>
      <div className="topbar-actions">
        <NetToggle lan={lan} onChange={onLanChange} />
        <button
          type="button"
          className="refresh-btn"
          data-spinning={refreshing}
          onClick={onRefresh}
          aria-label="刷新配置和状态"
          title="刷新配置和状态"
        >
          <RefreshIcon />
        </button>
      </div>
    </header>
  );
}
