import fs from 'node:fs';
import nock from 'nock';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import Payload from '../../src/request/payload.js';
import RequestBuilder from '../../src/request/request.builder.js';
import { execute } from '../../src/request/request.handler.js';

const SOME_BASE_URL = 'https://someapi.yoti.com';
const SOME_ENDPOINT = '/some/endpoint';
const SOME_ENDPOINT_REG_EXP = new RegExp(`^${SOME_ENDPOINT}`);
const SOME_PEM_STRING = fs.readFileSync(
  './tests/sample-data/keys/node-sdk-test.pem',
  'utf8',
);
const ALLOWED_METHODS = ['POST', 'PUT', 'PATCH', 'GET', 'DELETE'];
const SOME_JSON_DATA = { some: 'json' };
const SOME_HEADERS = { 'Some-Header': 'some value' };
const SOME_JSON_DATA_STRING = JSON.stringify(SOME_JSON_DATA);
const SOME_JSON_RECEIPT_DATA = { receipt: 'some receipt' };
const SOME_JSON_RECEIPT_DATA_STRING = JSON.stringify(SOME_JSON_RECEIPT_DATA);
const SOME_DATA = 'someData';
const SOME_REQUEST = new RequestBuilder()
  .withBaseUrl(SOME_BASE_URL)
  .withEndpoint(SOME_ENDPOINT)
  .withMethod('GET')
  .withPemString(SOME_PEM_STRING)
  .build();

/**
 * @param {string} method
 * @param {string} uri
 * @param {integer} responseCode
 * @param {string} body
 */
// biome-ignore lint/complexity/useMaxParams: fair
const mockResponse = (method, uri, responseCode, body, headers) => {
  const scope = nock(SOME_BASE_URL);
  const interceptor = scope[method.toLowerCase()](uri);
  interceptor.reply(responseCode, body, headers);
};

describe('yotiRequest', () => {
  afterEach(() => {
    nock.cleanAll();
  });

  ALLOWED_METHODS.forEach((ALLOWED_METHOD) => {
    describe(`when empty response is returned for ${ALLOWED_METHOD} method`, () => {
      beforeEach(() => {
        mockResponse(ALLOWED_METHOD, SOME_ENDPOINT_REG_EXP, 200, '', {
          'content-type': 'application/json',
        });
      });

      it('should return YotiResponse', async () => {
        const request = new RequestBuilder()
          .withBaseUrl(SOME_BASE_URL)
          .withEndpoint(SOME_ENDPOINT)
          .withMethod(ALLOWED_METHOD)
          .withPayload(new Payload(''))
          .withPemString(SOME_PEM_STRING)
          .build();

        const response = await execute(request);
        expect(response.getParsedResponse()).toBeNull();
        expect(response.getBody()).toBeNull();
        expect(response.getStatusCode()).toBe(200);
      });
    });
    describe(`when JSON response is returned for ${ALLOWED_METHOD} method`, () => {
      beforeEach(() => {
        mockResponse(
          ALLOWED_METHOD,
          SOME_ENDPOINT_REG_EXP,
          200,
          SOME_JSON_DATA_STRING,
          {
            'content-type': 'application/json',
          },
        );
      });

      it('should return YotiResponse', async () => {
        const request = new RequestBuilder()
          .withBaseUrl(SOME_BASE_URL)
          .withEndpoint(SOME_ENDPOINT)
          .withMethod(ALLOWED_METHOD)
          .withPayload(new Payload(''))
          .withPemString(SOME_PEM_STRING)
          .build();

        const response = await execute(request);
        expect(response.getParsedResponse()).toStrictEqual(SOME_JSON_DATA);
        expect(response.getBody()).toBe(SOME_JSON_DATA_STRING);
        expect(response.getReceipt()).toBeNull();
        expect(response.getStatusCode()).toBe(200);
      });
    });
  });
  describe('when receipt is returned', () => {
    beforeEach(() => {
      nock(SOME_BASE_URL)
        .get(SOME_ENDPOINT_REG_EXP)
        .reply(200, SOME_JSON_RECEIPT_DATA_STRING, {
          'content-type': 'application/json',
        });
    });

    it('should return YotiResponse', async () => {
      const response = await execute(SOME_REQUEST);
      expect(response.getParsedResponse()).toStrictEqual(
        SOME_JSON_RECEIPT_DATA,
      );
      expect(response.getBody()).toBe(SOME_JSON_RECEIPT_DATA_STRING);
      expect(response.getReceipt()).toStrictEqual(
        SOME_JSON_RECEIPT_DATA.receipt,
      );
      expect(response.getStatusCode()).toBe(200);
    });
  });
  describe('when headers are returned', () => {
    beforeEach(() => {
      nock(SOME_BASE_URL)
        .get(SOME_ENDPOINT_REG_EXP)
        .reply(200, SOME_JSON_DATA_STRING, SOME_HEADERS);
    });
    it('should return YotiResponse with headers', async () => {
      const response = await execute(SOME_REQUEST, true);
      expect(response).toHaveHeaders(SOME_HEADERS);
    });
  });
  [
    'application/octet-stream',
    'application/pdf',
    'image/jpeg',
    'image/png',
  ].forEach((mimeType) => {
    describe(`when ${mimeType} content is returned`, () => {
      beforeEach(() => {
        nock(SOME_BASE_URL).get(SOME_ENDPOINT_REG_EXP).reply(200, SOME_DATA, {
          'Content-Type': mimeType,
        });
      });
      it('should return YotiResponse', async () => {
        const response = await execute(SOME_REQUEST, true);
        expect(response.getParsedResponse()).toBeInstanceOf(Buffer);
        expect(response.getParsedResponse().toString()).toBe(SOME_DATA);
        expect(response.getBody().toString()).toBe(SOME_DATA);
        expect(response.getStatusCode()).toBe(200);
      });
    });
  });
  ['text/plain'].forEach((mimeType) => {
    describe(`when ${mimeType} content is returned`, () => {
      beforeEach(() => {
        nock(SOME_BASE_URL).get(SOME_ENDPOINT_REG_EXP).reply(200, SOME_DATA, {
          'Content-Type': mimeType,
        });
      });
      it('should return YotiResponse', async () => {
        const response = await execute(SOME_REQUEST);
        expect(response.getBody()).toBe(SOME_DATA);
      });
    });
  });
});

expect.extend({
  toHaveHeaders(response, expectedHeaders) {
    Object.keys(expectedHeaders).forEach((header) => {
      // Note: Response header names are lowercased by superagent.
      const headerValue = response.getHeaders()[header.toLowerCase()];
      const expectedHeaderValue = expectedHeaders[header];

      expect(headerValue).toBe(expectedHeaderValue);
    });
    return {
      message: () => 'Response contains expected headers',
      pass: true,
    };
  },
});
