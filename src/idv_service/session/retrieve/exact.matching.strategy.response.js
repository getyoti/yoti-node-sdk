import Validation from '../../../yoti_common/validation.js';
import CaMatchingStrategyResponse from './ca.matching.strategy.response.js';

class ExactMatchingStrategyResponse extends CaMatchingStrategyResponse {
  constructor(matchingStrategy) {
    super(matchingStrategy);

    Validation.isBoolean(matchingStrategy.exact_match, 'exact_match');
    /** @private */
    this.exactMatch = matchingStrategy.exact_match;
  }

  /**
   *
   * @return {number}
   */
  isExactMatch() {
    return this.exactMatch;
  }
}

export default ExactMatchingStrategyResponse;
