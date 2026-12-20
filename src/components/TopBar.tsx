import logo from '../assets/logo.svg';
import { NetToggle } from './NetToggle';
import { RefreshIcon } from './icons';

const APP_TITLE = import.meta.env.VITE_APP_TITLE || 'Waypoint';
const APP_SUBTITLE = import.meta.env.VITE_APP_SUBTITLE || '家庭服务入口';

interface TopBarProps {
  lan: boolean;
  onLanChange: (lan: boolean) => void;
  onRefresh: () => void;
  refreshing?: boolean;
  showNetToggle?: boolean;
}

export function TopBar({
  lan,
  onLanChange,
  onRefresh,
  refreshing = false,
  showNetToggle = false,
}: TopBarProps) {
  return (
    <header className="topbar">
      <div className="brand">
        <img src={logo} className="brand-mark" alt="" />
        <div className="brand-copy">
          <h1>{APP_TITLE}</h1>
          <p>{APP_SUBTITLE}</p>
        </div>
      </div>
      <div className="topbar-actions">
        {showNetToggle && <NetToggle lan={lan} onChange={onLanChange} />}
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
