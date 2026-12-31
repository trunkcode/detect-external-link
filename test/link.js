'use strict';

const assert = require('node:assert');
const { describe, it } = require('node:test');
const detectExternalLink = require('../dist/cjs/index.js').default;

const own = { hosts: ['example.com'] };
const external = (link, options = own) => assert.strictEqual(detectExternalLink(link, options), true, link);
const internal = (link, options = own) => assert.strictEqual(detectExternalLink(link, options), false, link);

describe('Relative links', () => {
  it('are internal', () => {
    for (const link of ['/test/abc/', '/a', '#a', '../a', 'a', '?a=1', '']) {
      internal(link);
      internal(link, { hosts: ['http://example.com', 'http://test.example.com'] });
    }
  });
});

describe('Absolute links with hosts', () => {
  it('own host is internal', () => {
    internal('http://example.com/test/abc/', { hosts: ['http://example.com'] });
    internal('http://test.example.com/test/abc/', { hosts: ['http://example.com', 'http://test.example.com'] });
    internal('//example.com/a');
  });

  it('other host is external', () => {
    external('http://example2.com/test/abc/', { hosts: ['http://example.com'] });
    external('http://test.example2.com/test/abc/', { hosts: ['http://example.com', 'http://test.example.com'] });
    external('//other.com/a');
  });

  it('www and the bare domain are different hosts', () => {
    external('https://www.example.com/');
    external('https://example.com/', { hosts: ['www.example.com'] });
  });

  it('IP addresses and underscores', () => {
    internal('http://127.0.0.1/a', { hosts: ['127.0.0.1'] });
    external('http://127.0.0.1/a');
    internal('http://[::1]:3000/a', { hosts: ['[::1]'] });
    external('http://[::1]/a');
    internal('https://my_host.example.com/a', { hosts: ['my_host.example.com'] });
  });

  it('ignores ports', () => {
    internal('https://example.com:8080/a');
    internal('https://example.com/a', { hosts: ['example.com:8080'] });
  });
});

describe('External links that used to be reported as internal', () => {
  it('uppercase protocol', () => {
    external('HTTPS://other.com');
    external('Http://other.com');
  });

  it('leading or trailing space', () => {
    external(' https://other.com');
    external('https://other.com ');
  });

  it('backslashes', () => {
    external('https:\\\\other.com');
    external('\\\\other.com');
    external('/\\other.com');
  });

  it('line break or tab inside the link', () => {
    external('ht\ntps://other.com');
    external('https://oth\ter.com');
    external('/\n/other.com');
  });
});

describe('Own links that used to be reported as external', () => {
  it('hosts written in other forms', () => {
    for (const host of ['EXAMPLE.com', 'example.com/', 'example.com:8080', '//example.com', ' example.com ', 'https://example.com/path', 'example.com.']) {
      internal('https://example.com/a', { hosts: [host] });
    }
  });

  it('hosts with special characters', () => {
    internal('https://münchen.de/a', { hosts: ['münchen.de'] });
    internal('https://xn--mnchen-3ya.de/a', { hosts: ['münchen.de'] });
    internal('https://münchen.de/a', { hosts: ['xn--mnchen-3ya.de'] });
  });

  it('hosts passed as text', () => {
    internal('https://example.com/a', { hosts: 'example.com' });
    external('https://other.com/a', { hosts: 'example.com' });
  });

  it('a dot after the host', () => {
    internal('https://example.com./');
  });
});

describe('Invalid links return false instead of throwing', () => {
  it('malformed URLs', () => {
    for (const link of ['http://', 'https://', 'https://[bad', 'https://exa mple.com', 'https://exa%20mple.com', 'https://a<b.com']) {
      internal(link);
      internal(link, undefined);
    }
  });

  it('not a string', () => {
    for (const link of [undefined, null, 42, {}, []]) {
      internal(link);
    }
  });

  it('bad options', () => {
    external('https://other.com/', null);
    external('https://other.com/', { hosts: null });
    external('https://other.com/', { hosts: [null, 42] });
    internal('https://example.com/', { hosts: [null, 'example.com'] });
  });
});

describe('Other protocols', () => {
  it('return false', () => {
    for (const link of ['mailto:a@other.com', 'tel:+100', 'ftp://other.com/a', 'javascript:void(0)', 'data:text/plain,a']) {
      internal(link);
    }
  });
});

describe('Subdomains with *.', () => {
  const options = { hosts: ['*.example.com'] };

  it('match subdomains', () => {
    internal('https://blog.example.com/a', options);
    internal('https://a.b.example.com/a', options);
    internal('https://BLOG.EXAMPLE.COM/a', options);
  });

  it('do not match the domain itself or lookalikes', () => {
    external('https://example.com/a', options);
    external('https://badexample.com/a', options);
    external('https://example.com.other.com/a', options);
  });

  it('combine with the domain itself', () => {
    const both = { hosts: ['example.com', '*.example.com'] };

    internal('https://example.com/a', both);
    internal('https://blog.example.com/a', both);
  });
});

describe('Without hosts', () => {
  it('no second argument', () => {
    assert.strictEqual(detectExternalLink('https://other.com/'), true);
    assert.strictEqual(detectExternalLink('http://example.com/test/abc/'), true);
    assert.strictEqual(detectExternalLink('/a'), false);
  });

  it('an empty hosts list makes every full http or https link external', () => {
    external('https://example.com/', { hosts: [] });
    external('http://other.com/', { hosts: [] });
    external('//other.com/', { hosts: [] });
    internal('/a', { hosts: [] });
  });
});

describe('ES module build', () => {
  it('works the same', async () => {
    const { default: esm } = await import('../dist/esm/index.js');

    assert.strictEqual(esm('https://other.com/', own), true);
    assert.strictEqual(esm('https://example.com/', own), false);
  });
});
