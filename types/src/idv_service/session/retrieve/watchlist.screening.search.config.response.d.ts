export default WatchlistScreeningSearchConfigResponse;
declare class WatchlistScreeningSearchConfigResponse extends WatchlistSearchConfigResponse {
    constructor(searchConfig: any);
    /** @private */
    private categories;
    /**
     * @returns {string[]}
     */
    getCategories(): string[];
}
import WatchlistSearchConfigResponse from './watchlist.search.config.response.js';
