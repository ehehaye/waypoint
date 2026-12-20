import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { ResolvedService } from '../types';
import { decodeQrSvg } from '../test/decodeQrSvg';
import { ServiceDetail } from './ServiceDetail';

const base: ResolvedService = {
  id: 'openlist',
  label: 'OpenList',
  lan: 'http://192.0.2.11:5244',
  url: 'http://192.0.2.11:5244',
};

describe('ServiceDetail QR code', () => {
  it.each([
    ['LAN address', 'http://192.0.2.11:5244'],
    ['WAN address', 'http://service.example.com:5244'],
    ['LAN-only service', 'http://192.0.2.151:5001'],
    ['router address', 'http://192.0.2.1'],
  ])('encodes the %s so it can be scanned', (_name, url) => {
    const { container } = render(<ServiceDetail service={{ ...base, url }} status="online" />);

    const svg = container.querySelector('.qr-frame svg');
    expect(svg).toBeTruthy();
    expect(decodeQrSvg(svg as SVGElement)).toBe(url);
  });
});
