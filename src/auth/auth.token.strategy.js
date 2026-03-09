import Validation from '../yoti_common/validation.js';

/**
 * Bearer token authentication strategy.
 *
 * @class AuthTokenStrategy
 */
class AuthTokenStrategy {
  /**
   * @param {string} token
   */
  constructor(token) {
    Validation.isString(token, 'token');
    /** @private */
    this.token = token;
  }

  createAuthHeaders() {
    return { Authorization: `Bearer ${this.token}` };
  }

  // biome-ignore lint/style/useThisInClassMethods: acceptable
  createQueryParams() {
    return {};
  }
}

export default AuthTokenStrategy;
