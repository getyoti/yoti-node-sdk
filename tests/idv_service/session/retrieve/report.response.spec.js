import { beforeEach, describe, expect, it } from 'vitest';
import BreakdownResponse from '../../../../src/idv_service/session/retrieve/breakdown.response.js';
import RecommendationResponse from '../../../../src/idv_service/session/retrieve/recommendation.response.js';
import ReportResponse from '../../../../src/idv_service/session/retrieve/report.response.js';

describe('ReportResponse', () => {
  let reportResponse;

  beforeEach(() => {
    reportResponse = new ReportResponse({
      recommendation: {},
      breakdown: [{}, {}],
    });
  });

  describe('#getRecommendation', () => {
    it('should return recommendation', () => {
      expect(reportResponse.getRecommendation()).toBeInstanceOf(
        RecommendationResponse,
      );
    });
  });

  describe('#getBreakdown', () => {
    it('should return list of breakdown items', () => {
      const breakdownItems = reportResponse.getBreakdown();
      expect(breakdownItems).toHaveLength(2);
      breakdownItems.forEach((breakdownItem) => {
        expect(breakdownItem).toBeInstanceOf(BreakdownResponse);
      });
    });
  });
});
