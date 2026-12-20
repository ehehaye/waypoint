import { describe, expect, it } from 'vitest';
import type { ServiceConfig } from '../types';
import { hostOf, resolveServiceUrl, resolveServices } from './url';

const withWan: ServiceConfig = {
  id: 'openlist',
  label: 'OpenList',
  lan: 'http://192.0.2.11:5244',
  wan: 'http://service.example.com:5244',
};

const lanOnly: ServiceConfig = {
  id: 'player',
  label: 'Player',
  lan: 'http://192.0.2.151:5001',
};

describe('hostOf', () => {
  it('keeps the port when present', () => {
    expect(hostOf('http://192.0.2.11:5244')).toBe('192.0.2.11:5244');
  });

  it('omits the default port', () => {
    expect(hostOf('http://192.0.2.1')).toBe('192.0.2.1');
  });

  it('returns the input for invalid urls', () => {
    expect(hostOf('not a url')).toBe('not a url');
  });
});

describe('resolveServiceUrl', () => {
  it('uses the lan address in LAN mode', () => {
    expect(resolveServiceUrl(withWan, true)).toBe('http://192.0.2.11:5244');
  });

  it('uses the wan address in WAN mode when defined', () => {
    expect(resolveServiceUrl(withWan, false)).toBe('http://service.example.com:5244');
  });

  it('falls back to the lan address when wan is missing', () => {
    expect(resolveServiceUrl(lanOnly, false)).toBe('http://192.0.2.151:5001');
  });
});

describe('resolveServices', () => {
  it('maps urls according to network mode', () => {
    expect(resolveServices([withWan, lanOnly], false)).toEqual([
      { ...withWan, url: 'http://service.example.com:5244' },
      { ...lanOnly, url: 'http://192.0.2.151:5001' },
    ]);
  });
});
