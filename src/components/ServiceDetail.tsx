import { QRCode } from 'antd';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ResolvedService } from '../types';
import { copyText } from '../utils/clipboard';
import type { ProbeStatus } from '../utils/probe';
import { STATUS_LABELS } from '../utils/probe';
import { CopyIcon, ExternalIcon } from './icons';

interface ServiceDetailProps {
  service?: ResolvedService;
  status?: ProbeStatus;
  error?: string;
}

export function ServiceDetail({ service, status = 'checking', error }: ServiceDetailProps) {
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const handleCopy = useCallback(async () => {
    if (!service) return;
    try {
      await copyText(service.url);
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }, [service]);

  if (error) {
    return (
      <section className="detail detail-status" role="alert">
        <h2>无法加载服务配置</h2>
        <p>{error}</p>
      </section>
    );
  }

  if (!service) {
    return (
      <section className="detail detail-status" aria-busy="true">
        <p>正在加载服务…</p>
      </section>
    );
  }

  return (
    <section className="detail" aria-live="polite">
      <div className="detail-heading">
        <h2>{service.label}</h2>
        <span className="status-pill" data-status={status}>
          <span className="status-dot" data-status={status} aria-hidden="true" />
          {STATUS_LABELS[status]}
        </span>
      </div>
      <div className="url-row">
        <a className="url-link" href={service.url} target="_blank" rel="noopener noreferrer">
          <span>{service.url}</span>
          <ExternalIcon />
        </a>
        <button
          type="button"
          className="copy-btn"
          data-copied={copied}
          onClick={handleCopy}
          aria-label={copied ? '已复制链接' : '复制链接'}
          title={copied ? '已复制' : '复制链接'}
        >
          <CopyIcon copied={copied} />
        </button>
      </div>
      <div className="qr-frame">
        <QRCode
          type="svg"
          value={service.url}
          size={208}
          color="#101218"
          bgColor="#ffffff"
          bordered={false}
        />
      </div>
      <p className="hint">{copied ? '链接已复制到剪贴板' : '手机扫码，或点击链接直接打开'}</p>
    </section>
  );
}
