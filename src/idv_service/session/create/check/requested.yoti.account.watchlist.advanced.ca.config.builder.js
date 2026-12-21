import RequestedWatchlistAdvancedCaConfigBuilder from './requested.watchlist.advanced.ca.config.builder.js';
import RequestedYotiAccountWatchlistAdvancedCaConfig from './requested.yoti.account.watchlist.advanced.ca.config.js';

/**
 * Builder to assist creation of {@link RequestedYotiAccountWatchlistAdvancedCaConfig}.
 *
 * @class RequestedYotiAccountWatchlistAdvancedCaConfigBuilder
 */
class RequestedYotiAccountWatchlistAdvancedCaConfigBuilder extends RequestedWatchlistAdvancedCaConfigBuilder {
  /**
   *
   * @return {RequestedYotiAccountWatchlistAdvancedCaConfig}
   */
  build() {
    return new RequestedYotiAccountWatchlistAdvancedCaConfig(
      this.removeDeceased,
      this.shareUrl,
      this.sources,
      this.matchingStrategy,
    );
  }
}

export default RequestedYotiAccountWatchlistAdvancedCaConfigBuilder;
