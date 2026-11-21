import { EXACT } from '../../../idv.constants.js';
import RequestedCaMatchingStrategy from './requested.ca.matching.strategy.js';

/**
 *
 * @class RequestedExactMatchingStrategy
 */
class RequestedExactMatchingStrategy extends RequestedCaMatchingStrategy {
  constructor() {
    super(EXACT);
  }

  /**
   * @returns {Object} data for JSON.stringify()
   */
  toJSON() {
    return {
      type: this.type,
    };
  }
}

export default RequestedExactMatchingStrategy;
