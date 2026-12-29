import WatchlistAdvancedCaReportResponse from './watchlist.advanced.ca.report.response.js';
import WatchlistCheckResponse from './watchlist.check.response.js';

class WatchlistAdvancedCaCheckResponse extends WatchlistCheckResponse {
  constructor(check) {
    super(check);

    if (check.report) {
      this.report = new WatchlistAdvancedCaReportResponse(check.report);
    }
  }

  /**
   *
   * @typedef {import('./report.response.js').default} ReportResponse
   *
   * @returns {ReportResponse|WatchlistAdvancedCaReportResponse}
   */
  getReport() {
    return this.report;
  }
}

export default WatchlistAdvancedCaCheckResponse;
