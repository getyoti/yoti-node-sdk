export default FuzzyMatchingStrategyResponse;
declare class FuzzyMatchingStrategyResponse extends CaMatchingStrategyResponse {
    /** @private */
    private fuzziness;
    /**
     *
     * @return {number}
     */
    getFuzziness(): number;
}
import CaMatchingStrategyResponse from './ca.matching.strategy.response.js';
