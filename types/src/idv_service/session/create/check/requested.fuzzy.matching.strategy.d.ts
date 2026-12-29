export default RequestedFuzzyMatchingStrategy;
/**
 *
 * @class RequestedFuzzyMatchingStrategy
 */
declare class RequestedFuzzyMatchingStrategy extends RequestedCaMatchingStrategy {
    constructor(fuzziness?: number);
    /** @private */
    private fuzziness;
    /**
     * @returns {Object} data for JSON.stringify()
     */
    toJSON(): any;
}
import RequestedCaMatchingStrategy from './requested.ca.matching.strategy.js';
