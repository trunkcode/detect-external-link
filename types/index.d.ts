export default function detectExternalLink (linkToCheck: string, options?: configOptions): boolean;

export type configOptions = {
  /**
   * Hosts that count as internal: `example.com`, `https://example.com` or `*.example.com` for its subdomains.
   */
  hosts?: string | string[];
};
