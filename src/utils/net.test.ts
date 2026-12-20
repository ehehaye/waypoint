import { describe, expect, it } from 'vitest';
import { isLan } from './net';

describe('isLan', () => {
  it.each([
    'localhost',
    '127.0.0.1',
    '10.0.0.8',
    '192.168.100.11',
    '172.16.0.1',
    '172.31.255.254',
    '169.254.10.20',
    '::1',
    '[::1]',
    'fe80::1',
    'fd12:3456::1',
    'fc00::1',
    'nas.local',
    'router.lan',
    'home.home',
    'svc.internal',
    'box.private',
    'gateway.local',
  ])('treats %s as LAN', (hostname) => {
    expect(isLan(hostname)).toBe(true);
  });

  it.each([
    '8.8.8.8',
    '1.1.1.1',
    '172.15.0.1',
    '172.32.0.1',
    'example.com',
    'service.example.com',
    'fcm.example.com',
    '2001:db8::1',
  ])('treats %s as WAN', (hostname) => {
    expect(isLan(hostname)).toBe(false);
  });
});
