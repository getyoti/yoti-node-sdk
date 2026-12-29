export default WatchlistScreeningSummaryResponse;
declare class WatchlistScreeningSummaryResponse extends WatchlistSummaryResponse {
    /** @private */
    private searchConfig;
    /**
     * @returns {WatchlistScreeningSearchConfigResponse}
     */
    getSearchConfig(): WatchlistScreeningSearchConfigResponse;
}
import WatchlistSummaryResponse from './watchlist.summary.response.js';
import WatchlistScreeningSearchConfigResponse from './watchlist.screening.search.config.response.js';
