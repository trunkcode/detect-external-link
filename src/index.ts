import type { configOptions } from '../types/index.d';

// Relative links resolve against this host, which can never be a real one (.invalid is reserved).
const BASE_HOST = 'relative.invalid';

function parseUrl (value: string, base?: string): URL | null {
  try {
    return new URL(value, base);
  } catch {
    return null;
  }
}

// The hostname of a `hosts` entry, written with or without a protocol, port or path.
function getHostname (host: string): string {
  const value = host.trim();
  const url = /^https?:\/\//i.test(value) ? value : `https://${value.replace(/^\/\//, '')}`;

  return parseUrl(url)?.hostname.replace(/\.$/, '') ?? '';
}

export default function detectExternalLink (linkToCheck: string, options: configOptions = {}): boolean {
  if (typeof linkToCheck !== 'string') {
    return false;
  }

  const link = parseUrl(linkToCheck, `https://${BASE_HOST}`);
  if (!link || !/^https?:$/.test(link.protocol) || link.hostname === BASE_HOST) {
    return false;
  }

  const hostname = link.hostname.replace(/\.$/, '');
  // Some browsers encode a space or other invalid character in the host instead of rejecting the link.
  if (!/^(?:[a-z0-9_.-]+|\[[0-9a-f:.]+\])$/.test(hostname)) {
    return false;
  }

  const hosts = ([] as unknown[]).concat(options?.hosts ?? [])
    .filter((host): host is string => typeof host === 'string');

  return !hosts.some((host) => {
    if (host.trim().startsWith('*.')) {
      const domain = getHostname(host.trim().slice(2));

      return domain !== '' && hostname.endsWith(`.${domain}`);
    }

    return getHostname(host) === hostname;
  });
}
