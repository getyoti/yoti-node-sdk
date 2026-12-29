import RequestedExactMatchingStrategy from './requested.exact.matching.strategy.js';

/**
 *
 * Builder to assist creation of {@link RequestedExactMatchingStrategy}.
 *
 * @class RequestedExactMatchingStrategyBuilder
 */
class RequestedExactMatchingStrategyBuilder {
  /**
   *
   * @return {RequestedExactMatchingStrategy}
   */
  // biome-ignore lint/style/useThisInClassMethods: acceptable
  build() {
    return new RequestedExactMatchingStrategy();
  }
}

export default RequestedExactMatchingStrategyBuilder;
