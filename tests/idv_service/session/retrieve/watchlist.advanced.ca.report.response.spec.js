import { beforeEach, describe, expect, it } from 'vitest';
import BreakdownResponse from '../../../../src/idv_service/session/retrieve/breakdown.response.js';
import RecommendationResponse from '../../../../src/idv_service/session/retrieve/recommendation.response.js';
import WatchlistAdvancedCaReportResponse from '../../../../src/idv_service/session/retrieve/watchlist.advanced.ca.report.response.js';
import WatchlistAdvancedCaSummaryResponse from '../../../../src/idv_service/session/retrieve/watchlist.advanced.ca.summary.response.js';
import WatchlistReportResponse from '../../../../src/idv_service/session/retrieve/watchlist.report.response.js';

describe('WatchlistScreeningReportResponse', () => {
  it('is a class that extends WatchlistSummaryResponse', () => {
    expect(WatchlistAdvancedCaReportResponse.prototype).toBeInstanceOf(
      WatchlistReportResponse,
    );
  });

  describe('given an instance of the class', () => {
    let reportResponse;

    beforeEach(() => {
      reportResponse = new WatchlistAdvancedCaReportResponse({
        recommendation: {},
        breakdown: [{}, {}],
        watchlist_summary: {},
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

    describe('#getWatchlistSummary', () => {
      it('should return watchlistSummary', () => {
        expect(reportResponse.getWatchlistSummary()).toBeInstanceOf(
          WatchlistAdvancedCaSummaryResponse,
        );
      });
    });
  });
});
