export default WatchlistAdvancedCaSummaryResponse;
declare class WatchlistAdvancedCaSummaryResponse extends WatchlistSummaryResponse {
    /** @private */
    private searchConfig;
    /**
     * @returns {WatchlistAdvancedCaSearchConfigResponse}
     */
    getSearchConfig(): WatchlistAdvancedCaSearchConfigResponse;
}
import WatchlistSummaryResponse from './watchlist.summary.response.js';
import WatchlistAdvancedCaSearchConfigResponse from './watchlist.advanced.ca.search.config.response.js';
