import WatchlistCheckResponse from './watchlist.check.response.js';
import WatchlistScreeningReportResponse from './watchlist.screening.report.response.js';

/**
 * @typedef {import('./report.response.js').default} ReportResponse
 */

class WatchlistScreeningCheckResponse extends WatchlistCheckResponse {
  constructor(check) {
    super(check);

    if (check.report) {
      this.report = new WatchlistScreeningReportResponse(check.report);
    }
  }

  /**
   *
   * @return {ReportResponse|WatchlistScreeningReportResponse}
   */
  getReport() {
    return this.report;
  }
}

export default WatchlistScreeningCheckResponse;
