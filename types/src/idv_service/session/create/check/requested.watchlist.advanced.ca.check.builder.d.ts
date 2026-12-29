export default RequestedWatchlistAdvancedCaCheckBuilder;
/**
 * Builder to assist the creation of {@link RequestedWatchlistAdvancedCaCheck}.
 *
 * @class RequestedWatchlistAdvancedCaCheckBuilder
 */
declare class RequestedWatchlistAdvancedCaCheckBuilder {
    /**
     *
     * @param config {RequestedWatchlistAdvancedCaConfig}
     *
     * @returns {this}
     */
    withConfig(config: RequestedWatchlistAdvancedCaConfig): this;
    config: RequestedWatchlistAdvancedCaConfig;
    build(): RequestedWatchlistAdvancedCaCheck;
}
import RequestedWatchlistAdvancedCaConfig from './requested.watchlist.advanced.ca.config.js';
import RequestedWatchlistAdvancedCaCheck from './requested.watchlist.advanced.ca.check.js';
