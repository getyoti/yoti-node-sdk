import Validation from '../../../../yoti_common/validation.js';
import RequestedWatchlistAdvancedCaCheck from './requested.watchlist.advanced.ca.check.js';
import RequestedWatchlistAdvancedCaConfig from './requested.watchlist.advanced.ca.config.js';

/**
 * Builder to assist the creation of {@link RequestedWatchlistAdvancedCaCheck}.
 *
 * @class RequestedWatchlistAdvancedCaCheckBuilder
 */
class RequestedWatchlistAdvancedCaCheckBuilder {
  /**
   *
   * @param config {RequestedWatchlistAdvancedCaConfig}
   *
   * @returns {this}
   */
  withConfig(config) {
    Validation.instanceOf(config, RequestedWatchlistAdvancedCaConfig, 'config');
    this.config = config;
    return this;
  }

  build() {
    return new RequestedWatchlistAdvancedCaCheck(this.config);
  }
}

export default RequestedWatchlistAdvancedCaCheckBuilder;
