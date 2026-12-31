# detect-external-link changelog

## 2.1.0 - Dec 31, 2026

### Fix

- External links are no longer reported as internal when they start with an uppercase protocol (`HTTPS://`), a space, backslashes (`https:\\other.com`, `\\other.com`, `/\other.com`) or contain a line break or tab.
- Own links are no longer reported as external when `hosts` is written as `EXAMPLE.com`, `example.com/`, `example.com:8080` or `//example.com`, uses special characters such as `münchen.de`, or is text instead of a list, or when the link has a dot after the host (`https://example.com./`).
- Invalid links such as `http://`, `https://[bad` and `https://exa mple.com`, and a first argument that isn't text, return `false` instead of throwing an error.
- TypeScript: the second argument is optional, and `hosts` can be text or a list.

### Enhancement

- `*.example.com` in `hosts` matches every subdomain of `example.com`, but not `example.com` itself.

### Maintenance

- CI, releases (npm trusted publishing), Dependabot and community files now come from `trunkcode/npm-package-tools`, replacing Travis CI and AppVeyor.
- Tests moved to Node.js's built-in test runner, and the type tests are no longer in the npm package.
- Requires Node.js 18 or newer.

## 2.0.1 - Sep 27, 2023

### Bug

- Add missing files

## 2.0.0 - Sep 27, 2023

### Enhancement

- Include ESM support

## 1.0.2 - Aug 25, 2023

### Bug

- Resolve Protocol relative URL issue

## 1.0.1 - Jul 26, 2023

### Enhancement

- Resolve issue with relative links

## 1.0.0 - Jul 25, 2023

- Initial Release
