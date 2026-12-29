export default WatchlistScreeningReportResponse;
declare class WatchlistScreeningReportResponse extends WatchlistReportResponse {
    /** @private */
    private watchListSummary;
    /**
     *
     * @return {WatchlistScreeningSummaryResponse}
     */
    getWatchlistSummary(): WatchlistScreeningSummaryResponse;
}
import WatchlistReportResponse from './watchlist.report.response.js';
import WatchlistScreeningSummaryResponse from './watchlist.screening.summary.response.js';
