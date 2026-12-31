![detect-external-link](https://raw.githubusercontent.com/trunkcode/detect-external-link/main/.github/assets/banner.png)

Node.js plugin that checks a link and tells you whether the URL is internal or external.

[![NPM version][npm-image]][npm-url]
[![Downloads][downloads-image]][npm-url]
[![CI][ci-image]][ci-url]
[![Downloads][jsdelivr-image]][jsdelivr-url]

Pass the hosts that count as internal, so it can tell internal and external links apart. It works in Node.js 18 or newer and in modern browsers.

## Install

Via `npm`

```bash
npm install detect-external-link
```

Via Yarn

```bash
yarn add detect-external-link
```

For vanilla HTML in modern browsers, import `detect-external-link` from jsDelivr:

```html
<script type="module">
import detectExternalLink from 'https://cdn.jsdelivr.net/npm/detect-external-link@2/+esm';

console.log(detectExternalLink('https://other.com/page/', { hosts: ['example.com'] }));
</script>
```

## Usage

```javascript
import detectExternalLink from 'detect-external-link';

const options = {
  hosts: ['example.com', '*.example.com']
};

detectExternalLink('https://other.com/page/', options);     // true
detectExternalLink('https://example.com/page/', options);   // false
detectExternalLink('https://blog.example.com/', options);   // false
detectExternalLink('/page/', options);                      // false
```

With CommonJS:

```javascript
const detectExternalLink = require('detect-external-link').default;

console.log(detectExternalLink('https://other.com/page/', { hosts: ['example.com'] }));
```

It returns `true` for an external link and `false` for everything else:

- Relative links (`/page/`, `../page/`, `#top`, `?a=1`) and links to a host in `hosts` are internal.
- `mailto:`, `tel:`, `ftp:` and other non-web links return `false`.
- Text that isn't a valid link, and a first argument that isn't text, return `false` instead of throwing an error.

## Options

| Option | Type | Required | Default | Description |
|:------:|:----:|:--------:|:-------:|:------------|
| hosts | Array or text | No | `[]` | Hosts that count as internal. |

Write each host with or without the protocol, port or path: `example.com`, `https://example.com/` and `example.com:8080` all mean `example.com`. Ports are ignored.

- `www.example.com` and `example.com` are different hosts: list both if both are yours.
- `*.example.com` matches every subdomain, such as `blog.example.com`, but not `example.com` itself.
- Without `hosts`, or with an empty list, every full `http` or `https` link is external.

[npm-image]: https://img.shields.io/npm/v/detect-external-link.svg
[npm-url]: https://www.npmjs.com/package/detect-external-link
[downloads-image]: https://img.shields.io/npm/dm/detect-external-link.svg

[ci-url]: https://github.com/trunkcode/detect-external-link/actions/workflows/ci.yml
[ci-image]: https://github.com/trunkcode/detect-external-link/actions/workflows/ci.yml/badge.svg

[jsdelivr-image]: https://img.shields.io/jsdelivr/npm/hm/detect-external-link
[jsdelivr-url]: https://www.jsdelivr.com/package/npm/detect-external-link
