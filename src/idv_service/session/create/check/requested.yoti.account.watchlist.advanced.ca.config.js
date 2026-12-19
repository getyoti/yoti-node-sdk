import { WITH_YOTI_ACCOUNT } from '../../../idv.constants.js';
import RequestedWatchlistAdvancedCaConfig from './requested.watchlist.advanced.ca.config.js';

/**
 * @typedef {import('./requested.watchlist.advanced.ca.check.js').default} RequestedWatchlistAdvancedCaCheck
 */

/**
 * The configuration applied when creating a {@link RequestedWatchlistAdvancedCaCheck}
 * with Yoti account
 *
 * @class RequestedYotiAccountWatchlistAdvancedCaConfig
 */
class RequestedYotiAccountWatchlistAdvancedCaConfig extends RequestedWatchlistAdvancedCaConfig {
  /**
   * @returns {Object} data for JSON.stringify()
   */
  toJSON() {
    return {
      type: WITH_YOTI_ACCOUNT,
      ...super.toJSON(),
    };
  }
}

export default RequestedYotiAccountWatchlistAdvancedCaConfig;
