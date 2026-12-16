/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Red Hat. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { describe, it } from 'node:test';
import { isValidUri, isValidUriReference } from '../src/languageservice/utils/uri.js';
import { expect } from 'chai';

const VALID_URIS = [
  'http://foo.bar/?baz=qux#quux',
  'http://foo.com/blah_(wikipedia)_blah#cite-1',
  'http://foo.bar/?q=Test%20URL-encoded%20stuff',
  'http://xn--nw2a.xn--j6w193g/',
  "http://-.~_!$&'()*+,;=:%40:80%2f::::::@example.com",
  'http://223.255.255.254',
  'ftp://ftp.is.co.za/rfc/rfc1808.txt',
  'ldap://[2001:db8::7]/c=GB?objectClass?one',
  'mailto:John.Doe@example.com',
  'news:comp.infosystems.www.servers.unix',
  'tel:+1-816-555-1212',
  'urn:oasis:names:specification:docbook:dtd:xml:4.1.2',
  'http://087.10.0.1/',
  'http://999.999.999.999/',
  'http://example.com:8080/',
  'http://[::1]:8080/',
  'http://user@[::1]/',
  'http://example.com:/',
];

const INVALID_URIS = [
  '//foo.bar/?baz=qux#quux',
  '/abc',
  '\\\\WINDOWS\\fileshare',
  'abc',
  'http:// shouldfail.com',
  ':// should fail',
  'https://[@example.org/test.txt',
  'https://example.org/foobar®.txt',
  'https://example.org/foobar\\.txt',
  'https://example.org/foobar".txt',
  'https://example.org/foobar<>.txt',
  'https://example.org/foobar{}.txt',
  'https://example.org/foobar^.txt',
  'https://example.org/foobar`.txt',
  'https://example.org/foo bar.txt',
  'https://example.org/foobar|.txt',
  'http://example.com/%6G',
  'http://example.com/%A',
  'http://example.com/%',
  '1http://example.com',
  'ht_tp://example.com',
  'http://example.com:abc/path',
  'http://[::ffff:01.2.3.4]',
  'http:/[::1]',
  'http://foo.bar/\n',
  'http://2001:0db8:85a3:0000:0000:8a2e:0370:7334',
  '',
];

const VALID_URI_REFERENCES = [
  'http://foo.bar/?baz=qux#quux',
  '//foo.bar/?baz=qux#quux',
  '/abc',
  'abc',
  '#fragment',
  '',
  '?query=1',
  '//',
  './this:that',
  'http://087.10.0.1/',
  'http://999.999.999.999/',
];

const INVALID_URI_REFERENCES = [
  '\\\\WINDOWS\\fileshare',
  '#frag\\ment',
  '/foobar®.txt',
  'https://example.org/foobar\\.txt',
  '/%zz',
  '/%A',
  '/%',
  '/a"b',
  '/[::1]',
  '//example.com:abc/p',
  '//a@b@example.com/',
  '//[::ffff:192.168.0.01]/p',
  '1:b',
  '/p\n',
];

describe('URI Tests', function () {
  describe('isValidUri', function () {
    it('accepts valid URIs', function () {
      for (const uri of VALID_URIS) {
        expect(isValidUri(uri), uri).to.equal(true);
      }
    });

    it('rejects invalid URIs', function () {
      for (const uri of INVALID_URIS) {
        expect(isValidUri(uri), uri).to.equal(false);
      }
    });
  });

  describe('isValidUriReference', function () {
    it('accepts valid URI references', function () {
      for (const uri of VALID_URI_REFERENCES) {
        expect(isValidUriReference(uri), uri).to.equal(true);
      }
    });

    it('rejects invalid URI references', function () {
      for (const uri of INVALID_URI_REFERENCES) {
        expect(isValidUriReference(uri), uri).to.equal(false);
      }
    });
  });
});
