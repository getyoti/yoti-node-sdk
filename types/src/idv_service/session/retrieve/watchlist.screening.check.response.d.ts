export default WatchlistScreeningCheckResponse;
export type ReportResponse = import("./report.response.js").default;
/**
 * @typedef {import('./report.response.js').default} ReportResponse
 */
declare class WatchlistScreeningCheckResponse extends WatchlistCheckResponse {
    /**
     *
     * @return {ReportResponse|WatchlistScreeningReportResponse}
     */
    getReport(): ReportResponse | WatchlistScreeningReportResponse;
}
import WatchlistCheckResponse from './watchlist.check.response.js';
import WatchlistScreeningReportResponse from './watchlist.screening.report.response.js';
