import WatchlistAdvancedCaSummaryResponse from './watchlist.advanced.ca.summary.response.js';
import WatchlistReportResponse from './watchlist.report.response.js';

class WatchlistAdvancedCaReportResponse extends WatchlistReportResponse {
  constructor(report) {
    super(report);

    if (report.watchlist_summary) {
      /** @private */
      this.watchListSummary = new WatchlistAdvancedCaSummaryResponse(
        report.watchlist_summary,
      );
    }
  }

  /**
   *
   * @return {WatchlistAdvancedCaSummaryResponse}
   */
  getWatchlistSummary() {
    return this.watchListSummary;
  }
}

export default WatchlistAdvancedCaReportResponse;
