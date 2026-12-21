import Validation from '../yoti_common/validation.js';
import Payload from './payload.js';
import * as requestHandler from './request.handler.js';

const SUPPORTED_METHODS = ['POST', 'PUT', 'PATCH', 'GET', 'DELETE'];

/**
 * Represents a HTTP request message.
 *
 * @class YotiRequest
 */
class YotiRequest {
  /**
   * @param {string} method
   * @param {string} url
   * @param {Object.<string, string>} headers
   * @param {import('./payload.js').default|null} [payload]
   * @param {(() => string|Promise<string>)|null} [signMessage] Signs the request on execute.
   */
  constructor(method, url, headers, payload = null, signMessage = null) {
    // Check if request method is supported
    if (SUPPORTED_METHODS.indexOf(method) === -1) {
      throw new Error(`HTTP method ${method} is not supported`);
    }
    /** @private */
    this.method = method;

    if (payload !== null) {
      Validation.instanceOf(payload, Payload, 'payload');
    }
    /** @private */
    this.payload = payload;

    Validation.isString(url, 'url');
    /** @private */
    this.url = url;

    Validation.hasOnlyStringValues(headers, 'headers');
    /** @private */
    this.headers = headers;

    /** @private */
    this.signMessage = signMessage;
  }

  /**
   * @returns {string}
   */
  getMethod() {
    return this.method;
  }

  /**
   * @returns {string}
   */
  getUrl() {
    return this.url;
  }

  /**
   * @returns {import('./payload.js').default|null}
   */
  getPayload() {
    return this.payload;
  }

  /**
   * @returns {Object.<string, string>}
   */
  getHeaders() {
    return this.headers;
  }

  /**
   * Executes the request.
   *
   * @param {boolean} buffer Return the response as a Buffer.
   *
   * @returns {Promise} Resolves {YotiResponse}
   */
  async execute(buffer = false) {
    if (this.signMessage) {
      const signature = await this.signMessage();
      Validation.notNullOrEmpty(signature, 'signature');
      Validation.isString(signature, 'signature');
      this.headers['X-Yoti-Auth-Digest'] = signature;
    }
    return requestHandler.execute(this, buffer);
  }
}

export default YotiRequest;
