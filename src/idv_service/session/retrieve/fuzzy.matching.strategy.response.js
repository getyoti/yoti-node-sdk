import Validation from '../../../yoti_common/validation.js';
import CaMatchingStrategyResponse from './ca.matching.strategy.response.js';

class FuzzyMatchingStrategyResponse extends CaMatchingStrategyResponse {
  constructor(matchingStrategy) {
    super(matchingStrategy);

    Validation.isNumber(matchingStrategy.fuzziness, 'fuzziness');
    /** @private */
    this.fuzziness = matchingStrategy.fuzziness;
  }

  /**
   *
   * @return {number}
   */
  getFuzziness() {
    return this.fuzziness;
  }
}

export default FuzzyMatchingStrategyResponse;
