const LAN_HOSTNAME_PREFIXES = ['localhost', '127.', '10.', '192.168.', '169.254.'];

const LAN_HOSTNAME_SUFFIXES = ['.local', '.lan', '.home', '.internal', '.private'];

const PRIVATE_172 = /^172\.(1[6-9]|2\d|3[01])\./;
const IPv6_LOOPBACK_OR_LINK_LOCAL = /^(::1$|fe[89ab][0-9a-f]:)/;
const IPv6_UNIQUE_LOCAL = /^f[cd][0-9a-f]{0,2}:/;

export function isLan(hostname = location.hostname) {
  const normalized = hostname.toLowerCase().replace(/^\[|\]$/g, '');

  if (normalized.includes(':')) {
    return (
      IPv6_LOOPBACK_OR_LINK_LOCAL.test(normalized) || IPv6_UNIQUE_LOCAL.test(normalized)
    );
  }

  if (PRIVATE_172.test(normalized)) return true;
  if (LAN_HOSTNAME_PREFIXES.some((prefix) => normalized.startsWith(prefix))) return true;
  return LAN_HOSTNAME_SUFFIXES.some((suffix) => normalized.endsWith(suffix));
}
