export default RequestedExactMatchingStrategy;
/**
 *
 * @class RequestedExactMatchingStrategy
 */
declare class RequestedExactMatchingStrategy extends RequestedCaMatchingStrategy {
    constructor();
    /**
     * @returns {Object} data for JSON.stringify()
     */
    toJSON(): any;
}
import RequestedCaMatchingStrategy from './requested.ca.matching.strategy.js';
