export default WatchlistAdvancedCaReportResponse;
declare class WatchlistAdvancedCaReportResponse extends WatchlistReportResponse {
    /** @private */
    private watchListSummary;
    /**
     *
     * @return {WatchlistAdvancedCaSummaryResponse}
     */
    getWatchlistSummary(): WatchlistAdvancedCaSummaryResponse;
}
import WatchlistReportResponse from './watchlist.report.response.js';
import WatchlistAdvancedCaSummaryResponse from './watchlist.advanced.ca.summary.response.js';
