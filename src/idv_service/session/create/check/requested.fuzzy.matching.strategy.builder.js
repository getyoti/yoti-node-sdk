import Validation from '../../../../yoti_common/validation.js';
import RequestedFuzzyMatchingStrategy from './requested.fuzzy.matching.strategy.js';

/**
 * Builder to assist creation of {@link RequestedFuzzyMatchingStrategy}.
 *
 * @class RequestedFuzzyMatchingStrategyBuilder
 */
class RequestedFuzzyMatchingStrategyBuilder {
  /**
   * Sets fuzziness used for matching strategy
   *
   * @param fuzziness {number}
   *
   * @returns {this}
   */
  withFuzziness(fuzziness) {
    Validation.isNumber(fuzziness, 'fuzziness');
    Validation.withinRange(fuzziness, 0, 1, 'fuzziness');
    this.fuzziness = fuzziness;
    return this;
  }

  /**
   *
   * @return {RequestedFuzzyMatchingStrategy}
   */
  build() {
    return new RequestedFuzzyMatchingStrategy(this.fuzziness);
  }
}

export default RequestedFuzzyMatchingStrategyBuilder;
