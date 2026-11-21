import CustomAccountWatchlistCaSearchConfigResponse from './custom.account.watchlist.ca.search.config.response.js';
import WatchlistAdvancedCaSearchConfigResponse from './watchlist.advanced.ca.search.config.response.js';
import WatchlistSummaryResponse from './watchlist.summary.response.js';
import YotiAccountWatchlistCaSearchConfigResponse from './yoti.account.watchlist.ca.search.config.response.js';

const WatchlistAdvancedCaSearchConfigResponseClassesByType = {
  [WatchlistAdvancedCaSearchConfigResponse.types.WITH_YOTI_ACCOUNT]:
    YotiAccountWatchlistCaSearchConfigResponse,
  [WatchlistAdvancedCaSearchConfigResponse.types.WITH_CUSTOM_ACCOUNT]:
    CustomAccountWatchlistCaSearchConfigResponse,
};

class WatchlistAdvancedCaSummaryResponse extends WatchlistSummaryResponse {
  constructor(summary) {
    super(summary);

    if (summary.search_config) {
      const WatchlistAdvancedCaSearchConfigResponseClass =
        WatchlistAdvancedCaSearchConfigResponseClassesByType[
          summary.search_config.type
        ];
      if (WatchlistAdvancedCaSearchConfigResponseClass) {
        /** @private */
        this.searchConfig = new WatchlistAdvancedCaSearchConfigResponseClass(
          summary.search_config,
        );
      }
    }
  }

  /**
   * @returns {WatchlistAdvancedCaSearchConfigResponse}
   */
  getSearchConfig() {
    return this.searchConfig;
  }
}

export default WatchlistAdvancedCaSummaryResponse;
