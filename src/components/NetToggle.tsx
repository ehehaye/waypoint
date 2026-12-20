interface NetToggleProps {
  lan: boolean;
  onChange: (lan: boolean) => void;
}

export function NetToggle({ lan, onChange }: NetToggleProps) {
  return (
    <div className="net-toggle" data-mode={lan ? 'lan' : 'wan'} role="group" aria-label="网络位置">
      <span className="net-thumb" aria-hidden="true" />
      <button type="button" aria-pressed={lan} onClick={() => onChange(true)}>
        内网
      </button>
      <button type="button" aria-pressed={!lan} onClick={() => onChange(false)}>
        外网
      </button>
    </div>
  );
}
