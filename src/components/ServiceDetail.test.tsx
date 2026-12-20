import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ResolvedService } from '../types';
import { ServiceDetail } from './ServiceDetail';

vi.mock('antd', () => ({
  QRCode: ({ value }: { value: string }) => <div data-testid="qr" data-value={value} />,
}));

const service: ResolvedService = {
  id: 'openlist',
  label: 'OpenList',
  lan: 'http://192.0.2.11:5244',
  url: 'http://192.0.2.11:5244',
};

afterEach(() => {
  Object.defineProperty(window, 'isSecureContext', { configurable: true, value: false });
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
});

describe('ServiceDetail', () => {
  it('shows loading state without service or error', () => {
    render(<ServiceDetail />);
    expect(screen.getByText('正在加载服务…')).toBeInTheDocument();
  });

  it('shows error state', () => {
    render(<ServiceDetail error="HTTP 500" />);
    expect(screen.getByRole('alert')).toHaveTextContent('无法加载服务配置');
    expect(screen.getByText('HTTP 500')).toBeInTheDocument();
  });

  it('renders service info, link, status and QR code', () => {
    render(<ServiceDetail service={service} status="online" />);

    expect(screen.getByRole('heading', { name: 'OpenList' })).toBeTruthy();
    const link = screen.getByRole('link', { name: /192\.0\.2\.11:5244/ });
    expect(link).toHaveAttribute('href', 'http://192.0.2.11:5244');
    expect(link).toHaveAttribute('target', '_blank');
    expect(screen.getByTestId('qr')).toHaveAttribute('data-value', 'http://192.0.2.11:5244');
    expect(screen.getByText('连接正常')).toBeInTheDocument();
  });

  it('shows offline status when unreachable', () => {
    render(<ServiceDetail service={service} status="offline" />);
    expect(screen.getByText('无法连接')).toBeInTheDocument();
  });

  it('copies the url and shows feedback', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(window, 'isSecureContext', { configurable: true, value: true });
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
    // 不用 userEvent，它会用自己的 clipboard stub 覆盖 navigator.clipboard
    render(<ServiceDetail service={service} />);

    fireEvent.click(screen.getByRole('button', { name: '复制链接' }));

    expect(writeText).toHaveBeenCalledWith('http://192.0.2.11:5244');
    await waitFor(() => {
      expect(screen.getByRole('button', { name: '已复制链接' })).toBeTruthy();
    });
    expect(screen.getByText('链接已复制到剪贴板')).toBeTruthy();
  });
});
