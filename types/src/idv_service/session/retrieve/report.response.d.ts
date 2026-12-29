export default ReportResponse;
declare class ReportResponse {
    constructor(report: any);
    /** @private */
    private recommendation;
    /** @private */
    private breakdown;
    /**
     * @returns {RecommendationResponse}
     */
    getRecommendation(): RecommendationResponse;
    /**
     * @returns {BreakdownResponse[]}
     */
    getBreakdown(): BreakdownResponse[];
}
import RecommendationResponse from './recommendation.response.js';
import BreakdownResponse from './breakdown.response.js';
