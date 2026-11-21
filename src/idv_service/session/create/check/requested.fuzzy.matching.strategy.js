import Validation from '../../../../yoti_common/validation.js';
import { FUZZY } from '../../../idv.constants.js';
import RequestedCaMatchingStrategy from './requested.ca.matching.strategy.js';

/**
 *
 * @class RequestedFuzzyMatchingStrategy
 */
class RequestedFuzzyMatchingStrategy extends RequestedCaMatchingStrategy {
  constructor(fuzziness = 0.5) {
    super(FUZZY);
    Validation.isNumber(fuzziness, 'fuzziness');
    Validation.withinRange(fuzziness, 0, 1, 'fuzziness');
    /** @private */
    this.fuzziness = fuzziness;
  }

  /**
   * @returns {Object} data for JSON.stringify()
   */
  toJSON() {
    return {
      type: this.type,
      fuzziness: this.fuzziness,
    };
  }
}

export default RequestedFuzzyMatchingStrategy;
