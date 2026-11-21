import { beforeEach, describe, expect, it } from 'vitest';
import BreakdownResponse from '../../../../src/idv_service/session/retrieve/breakdown.response.js';
import RecommendationResponse from '../../../../src/idv_service/session/retrieve/recommendation.response.js';
import WatchlistReportResponse from '../../../../src/idv_service/session/retrieve/watchlist.report.response.js';
import WatchlistScreeningReportResponse from '../../../../src/idv_service/session/retrieve/watchlist.screening.report.response.js';
import WatchlistScreeningSummaryResponse from '../../../../src/idv_service/session/retrieve/watchlist.screening.summary.response.js';

describe('WatchlistScreeningReportResponse', () => {
  it('is a class that extends WatchlistSummaryResponse', () => {
    expect(WatchlistScreeningReportResponse.prototype).toBeInstanceOf(
      WatchlistReportResponse,
    );
  });

  describe('given an instance of the class', () => {
    let reportResponse;

    beforeEach(() => {
      reportResponse = new WatchlistScreeningReportResponse({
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
          WatchlistScreeningSummaryResponse,
        );
      });
    });
  });
});
