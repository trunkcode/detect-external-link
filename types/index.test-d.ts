import { expectType, expectError } from 'tsd';
import detectExternalLink, { configOptions } from './index';

expectType<boolean>(detectExternalLink('https://example.com'));
expectType<boolean>(detectExternalLink('https://example.com', {}));
expectType<boolean>(detectExternalLink('https://example.com', { hosts: 'example.com' }));
expectType<boolean>(detectExternalLink('https://example.com', { hosts: ['example.com', '*.example.com'] }));

const options: configOptions = { hosts: ['http://example.com', 'http://test.example.com'] };
expectType<boolean>(detectExternalLink('/a', options));

expectError(detectExternalLink('https://example.com', { hosts: 42 }));
expectError(detectExternalLink());
