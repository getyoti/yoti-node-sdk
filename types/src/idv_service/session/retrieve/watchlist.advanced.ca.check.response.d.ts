export default WatchlistAdvancedCaCheckResponse;
declare class WatchlistAdvancedCaCheckResponse extends WatchlistCheckResponse {
    /**
     *
     * @typedef {import('./report.response.js').default} ReportResponse
     *
     * @returns {ReportResponse|WatchlistAdvancedCaReportResponse}
     */
    getReport(): import("./report.response.js").default | WatchlistAdvancedCaReportResponse;
}
import WatchlistCheckResponse from './watchlist.check.response.js';
import WatchlistAdvancedCaReportResponse from './watchlist.advanced.ca.report.response.js';
