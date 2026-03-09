import { randomUUID } from 'node:crypto';
import { getRSASignatureForMessage } from '../yoti_common/index.js';
import Validation from '../yoti_common/validation.js';

/**
 * Signed request authentication strategy.
 *
 * @class SignedRequestStrategy
 */
class SignedRequestStrategy {
  /**
   * @param {string} pem
   */
  constructor(pem) {
    Validation.notNullOrEmpty(pem, 'pem');
    /** @private */
    this.pem = pem;
  }

  /**
   * @param {string} method
   * @param {string} endpointPath
   * @param {string} payloadBase64
   *
   * @returns {Object.<string, string>}
   */
  createAuthHeaders(method, endpointPath, payloadBase64) {
    const messageSignature = getRSASignatureForMessage(
      `${method}&${endpointPath}${payloadBase64}`,
      this.pem,
    );
    return { 'X-Yoti-Auth-Digest': messageSignature };
  }

  /**
   * @returns {Object.<string, string|number>}
   */
  // biome-ignore lint/style/useThisInClassMethods: acceptable
  createQueryParams() {
    return {
      nonce: randomUUID(),
      timestamp: Date.now(),
    };
  }
}

export default SignedRequestStrategy;
