export default ExactMatchingStrategyResponse;
declare class ExactMatchingStrategyResponse extends CaMatchingStrategyResponse {
    /** @private */
    private exactMatch;
    /**
     *
     * @return {number}
     */
    isExactMatch(): number;
}
import CaMatchingStrategyResponse from './ca.matching.strategy.response.js';
