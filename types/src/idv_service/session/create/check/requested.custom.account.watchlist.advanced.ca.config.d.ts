export default RequestedCustomAccountWatchlistAdvancedCaConfig;
export type RequestedWatchlistAdvancedCaCheck = import("./requested.watchlist.advanced.ca.check.js").default;
export type RequestedCaSources = import("./requested.ca.sources.js").default;
export type RequestedCaMatchingStrategy = import("./requested.ca.matching.strategy.js").default;
/**
 * @typedef {import('./requested.watchlist.advanced.ca.check.js').default} RequestedWatchlistAdvancedCaCheck
 * @typedef {import('./requested.ca.sources.js').default} RequestedCaSources
 * @typedef {import('./requested.ca.matching.strategy.js').default} RequestedCaMatchingStrategy
 */
/**
 * The configuration applied when creating a {@link RequestedWatchlistAdvancedCaCheck}
 * with custom account
 *
 * @class RequestedCustomAccountWatchlistAdvancedCaConfig
 */
declare class RequestedCustomAccountWatchlistAdvancedCaConfig extends RequestedWatchlistAdvancedCaConfig {
    /**
     *
     * @param removeDeceased {boolean}
     * @param shareUrl {boolean}
     * @param sources {RequestedCaSources}
     * @param matchingStrategy {RequestedCaMatchingStrategy}
     * @param apiKey {string}
     * @param monitoring {boolean}
     * @param tags {object}
     * @param clientRef {string}
     */
    constructor(removeDeceased: boolean, shareUrl: boolean, sources: RequestedCaSources, matchingStrategy: RequestedCaMatchingStrategy, apiKey: string, monitoring: boolean, tags: object, clientRef: string);
    /** @private */
    private apiKey;
    /** @private */
    private monitoring;
    /** @private */
    private tags;
    /** @private */
    private clientRef;
}
import RequestedWatchlistAdvancedCaConfig from './requested.watchlist.advanced.ca.config.js';
