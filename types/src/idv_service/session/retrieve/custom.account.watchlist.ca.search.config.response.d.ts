export default CustomAccountWatchlistCaSearchConfigResponse;
declare class CustomAccountWatchlistCaSearchConfigResponse extends WatchlistAdvancedCaSearchConfigResponse {
    /** @private */
    private apiKey;
    /** @private */
    private monitoring;
    /** @private */
    private tags;
    /** @private */
    private clientRef;
    /**
     *
     * @return {string}
     */
    getApiKey(): string;
    /**
     *
     * @return {boolean}
     */
    isMonitoring(): boolean;
    /**
     *
     * @return {{[k: string]: string}}
     */
    getTags(): {
        [k: string]: string;
    };
    /**
     *
     * @return {string}
     */
    getClientRef(): string;
}
import WatchlistAdvancedCaSearchConfigResponse from './watchlist.advanced.ca.search.config.response.js';
