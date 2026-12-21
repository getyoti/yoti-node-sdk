export default RequestedWatchlistAdvancedCaConfig;
export type RequestedWatchlistAdvancedCaCheck = import("./requested.watchlist.advanced.ca.check.js").default;
/**
 * @typedef {import('./requested.watchlist.advanced.ca.check.js').default} RequestedWatchlistAdvancedCaCheck
 */
/**
 * The base configuration applied when creating a {@link RequestedWatchlistAdvancedCaCheck}
 *
 * @class RequestedWatchlistAdvancedCaConfig
 */
declare class RequestedWatchlistAdvancedCaConfig {
    /**
     *
     * @param removeDeceased {boolean}
     * @param shareUrl {boolean}
     * @param sources {RequestedCaSources}
     * @param matchingStrategy {RequestedCaMatchingStrategy}
     */
    constructor(removeDeceased: boolean, shareUrl: boolean, sources: RequestedCaSources, matchingStrategy: RequestedCaMatchingStrategy);
    /** @private */
    private removeDeceased;
    /** @private */
    private shareUrl;
    /** @private */
    private sources;
    /** @private */
    private matchingStrategy;
    /**
     * @returns {Object} data for JSON.stringify()
     */
    toJSON(): any;
}
import RequestedCaSources from './requested.ca.sources.js';
import RequestedCaMatchingStrategy from './requested.ca.matching.strategy.js';
