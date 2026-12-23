import Validation from '../../../yoti_common/validation.js';
import BreakdownResponse from './breakdown.response.js';
import RecommendationResponse from './recommendation.response.js';

class ReportResponse {
  constructor(report) {
    if (report.recommendation) {
      /** @private */
      this.recommendation = new RecommendationResponse(report.recommendation);
    }

    if (report.breakdown) {
      Validation.isArray(report.breakdown, 'breakdown');
      /** @private */
      this.breakdown = report.breakdown.map(
        (breakdown) => new BreakdownResponse(breakdown),
      );
    } else {
      /** @private */
      this.breakdown = [];
    }
  }

  /**
   * @returns {RecommendationResponse}
   */
  getRecommendation() {
    return this.recommendation;
  }

  /**
   * @returns {BreakdownResponse[]}
   */
  getBreakdown() {
    return this.breakdown;
  }
}

export default ReportResponse;
