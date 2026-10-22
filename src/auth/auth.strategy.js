/**
 * Abstract class
 *
 * @class AuthStrategy
 */
class AuthStrategy {
  constructor() {
    const currentClass = new.target;
    if (currentClass === AuthStrategy) {
      throw new Error('AuthStrategy can not be instantiated');
    }
  }

  /**
   * @return any
   */
  // biome-ignore lint/style/useThisInClassMethods: acceptable
  createAuthHeaders(...args) {
    throw new Error('Not implemented');
  }

  /**
   * @return any
   */
  // biome-ignore lint/style/useThisInClassMethods: acceptable
  createQueryParams(...args) {
    throw new Error('Not implemented');
  }
}

export default AuthStrategy;
