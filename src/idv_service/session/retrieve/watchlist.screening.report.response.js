import WatchlistReportResponse from './watchlist.report.response.js';
import WatchlistScreeningSummaryResponse from './watchlist.screening.summary.response.js';

class WatchlistScreeningReportResponse extends WatchlistReportResponse {
  constructor(report) {
    super(report);

    if (report.watchlist_summary) {
      /** @private */
      this.watchListSummary = new WatchlistScreeningSummaryResponse(
        report.watchlist_summary,
      );
    }
  }

  /**
   *
   * @return {WatchlistScreeningSummaryResponse}
   */
  getWatchlistSummary() {
    return this.watchListSummary;
  }
}

export default WatchlistScreeningReportResponse;
