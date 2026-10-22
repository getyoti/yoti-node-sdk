import Validation from '../yoti_common/validation.js';
import AuthStrategy from './auth.strategy.js';

/**
 * Bearer token authentication strategy.
 *
 * @class SingleTokenStrategy
 */
class SingleTokenStrategy extends AuthStrategy {
  /**
   * @param {string} token
   */
  constructor(token) {
    super();
    Validation.isString(token, 'token');
    /** @protected */
    this.token = token;
  }

  /**
   * @returns {{Authorization: string}}
   */
  createAuthHeaders() {
    return { Authorization: `Bearer ${this.token}` };
  }

  // biome-ignore lint/style/useThisInClassMethods: acceptable
  createQueryParams() {
    return {};
  }
}

export default SingleTokenStrategy;
