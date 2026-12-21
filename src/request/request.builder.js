import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import yotiPackage from '../../package.json' with { type: 'json' };
import {
  getRSASignatureForMessage,
  requestCanSendPayload,
} from '../yoti_common/index.js';
import Validation from '../yoti_common/validation.js';
import { ContentType } from './constants.js';
import YotiRequest from './request.js';

const SDK_IDENTIFIER = 'Node';

/**
 * Receives the message to sign and returns its base64 RSA-SHA256 signature.
 *
 * @typedef {(message: string) => string|Promise<string>} RequestSigner
 */

/**
 * Build a query string.
 *
 * @param {Object.<string, string|number|boolean>} queryParams
 *
 * @returns {string}
 */
const buildQueryString = (queryParams) =>
  Object.keys(queryParams)
    .map(
      (k) => `${encodeURIComponent(k)}=${encodeURIComponent(queryParams[k])}`,
    )
    .join('&');

/**
 * Builds a request.
 *
 * @class RequestBuilder
 */
class RequestBuilder {
  /**
   * Set initial properties.
   */
  constructor() {
    /** @private */
    this.headers = {};
    /** @private */
    this.queryParams = {};
  }

  /**
   * @param {string} baseUrl Base URL without trailing slashes.
   *
   * @returns {RequestBuilder}
   */
  withBaseUrl(baseUrl) {
    this.baseUrl = baseUrl.replace(/\/+$/, '');
    return this;
  }

  /**
   * @param {string} endpoint Endpoint with a single leading slash.
   *
   * @returns {RequestBuilder}
   */
  withEndpoint(endpoint) {
    this.endpoint = `/${endpoint.replace(/^\/+/, '')}`;
    return this;
  }

  /**
   * @param {string} pem
   *
   * @returns {RequestBuilder}
   */
  withPemString(pem) {
    this.pem = pem;
    return this;
  }

  /**
   * @param {string} filePath
   *
   * @returns {RequestBuilder}
   */
  withPemFilePath(filePath) {
    return this.withPemString(readFileSync(filePath, 'utf8'));
  }

  /**
   * Signs the request with a custom signer instead of a PEM (e.g. a KMS, HSM
   * or remote key service). The signer is called when the request is executed.
   *
   * @param {RequestSigner} signer
   *
   * @returns {RequestBuilder}
   */
  withSigner(signer) {
    this.signer = signer;
    return this;
  }

  /**
   * @param {string} name
   * @param {string} value
   *
   * @returns {RequestBuilder}
   */
  withHeader(name, value) {
    Validation.isString(name, 'Header name');
    Validation.isString(value, `'${name}' header`);

    this.headers[name] = value;
    return this;
  }

  /**
   * @param {string} method
   *
   * @returns {RequestBuilder}
   */
  withMethod(method) {
    this.method = method;
    return this;
  }

  /**
   * @returns {RequestBuilder}
   */
  withGet() {
    return this.withMethod('GET');
  }

  /**
   * @returns {RequestBuilder}
   */
  withPost() {
    return this.withMethod('POST');
  }

  /**
   * @returns {RequestBuilder}
   */
  withPut() {
    return this.withMethod('PUT');
  }

  /**
   * @param {import('./payload.js').default} payload
   *
   * @returns {RequestBuilder}
   */
  withPayload(payload) {
    this.payload = payload;
    return this;
  }

  /**
   * @param {string} name
   * @param {string|boolean|number} value
   *
   * @returns {RequestBuilder}
   */
  withQueryParam(name, value) {
    this.queryParams[name] = value;
    return this;
  }

  /**
   * Default request headers.
   *
   * @param {string|null} messageSignature null when a signer signs the request on execute.
   */
  getDefaultHeaders(messageSignature) {
    const defaultHeaders = {
      'X-Yoti-SDK': SDK_IDENTIFIER,
      'X-Yoti-SDK-Version': `${SDK_IDENTIFIER}-${yotiPackage.version}`,
      Accept: ContentType.JSON,
    };

    if (messageSignature) {
      defaultHeaders['X-Yoti-Auth-Digest'] = messageSignature;
    }

    if (this.payload) {
      if (this.payload.getContentType() === ContentType.FORM_DATA) {
        defaultHeaders['Content-Type'] =
          `${ContentType.FORM_DATA}; boundary=${this.payload.getRawData().getBoundary()}`;
      } else {
        defaultHeaders['Content-Type'] = this.payload.getContentType();
      }
    }

    return defaultHeaders;
  }

  /**
   * @returns {YotiRequest}
   */
  build() {
    if (!this.baseUrl) {
      throw new Error('Base URL must be specified');
    }
    if (!this.pem && !this.signer) {
      throw new Error('PEM file path or string must be provided');
    }

    // Merge provided query params with nonce and timestamp.
    const queryString = buildQueryString(
      Object.assign(this.queryParams, {
        nonce: randomUUID(),
        timestamp: Date.now(),
      }),
    );

    // Build endpoint and url.
    const endpointPath = `${this.endpoint}?${queryString}`;

    // Check if this method can include payload data in the request body
    let payloadBase64 = '';
    if (this.payload && requestCanSendPayload(this.method)) {
      payloadBase64 = `&${this.payload.getBase64Payload()}`;
    }

    const message = `${this.method}&${endpointPath}${payloadBase64}`;

    // With a signer, the message is signed when the request is executed.
    const { signer } = this;
    const messageSignature = signer
      ? null
      : getRSASignatureForMessage(message, this.pem);
    const signMessage = signer ? () => signer(message) : null;

    // Merge custom headers with default headers.
    const headers = Object.assign(
      this.getDefaultHeaders(messageSignature),
      this.headers,
    );

    // Build full url.
    const url = `${this.baseUrl}${endpointPath}`;

    return new YotiRequest(
      this.method,
      url,
      headers,
      this.payload,
      signMessage,
    );
  }
}

export default RequestBuilder;
