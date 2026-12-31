"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = detectExternalLink;
const BASE_HOST = 'relative.invalid';
function parseUrl(value, base) {
    try {
        return new URL(value, base);
    }
    catch {
        return null;
    }
}
function getHostname(host) {
    const value = host.trim();
    const url = /^https?:\/\//i.test(value) ? value : `https://${value.replace(/^\/\//, '')}`;
    return parseUrl(url)?.hostname.replace(/\.$/, '') ?? '';
}
function detectExternalLink(linkToCheck, options = {}) {
    if (typeof linkToCheck !== 'string') {
        return false;
    }
    const link = parseUrl(linkToCheck, `https://${BASE_HOST}`);
    if (!link || !/^https?:$/.test(link.protocol) || link.hostname === BASE_HOST) {
        return false;
    }
    const hostname = link.hostname.replace(/\.$/, '');
    if (!/^(?:[a-z0-9_.-]+|\[[0-9a-f:.]+\])$/.test(hostname)) {
        return false;
    }
    const hosts = [].concat(options?.hosts ?? [])
        .filter((host) => typeof host === 'string');
    return !hosts.some((host) => {
        if (host.trim().startsWith('*.')) {
            const domain = getHostname(host.trim().slice(2));
            return domain !== '' && hostname.endsWith(`.${domain}`);
        }
        return getHostname(host) === hostname;
    });
}
