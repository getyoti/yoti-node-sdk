import Validation from '../../../../yoti_common/validation.js';
import IDVConstants from '../../../idv.constants.js';
import RequestedCheck from './requested.check.js';
import RequestedWatchlistAdvancedCaConfig from './requested.watchlist.advanced.ca.config.js';

/**
 * @class RequestedWatchlistAdvancedCaCheck
 */
class RequestedWatchlistAdvancedCaCheck extends RequestedCheck {
  /**
   * @param {RequestedWatchlistAdvancedCaConfig} config
   */
  constructor(config) {
    Validation.instanceOf(config, RequestedWatchlistAdvancedCaConfig, 'config');

    super(IDVConstants.WATCHLIST_ADVANCED_CA, config);
  }
}

export default RequestedWatchlistAdvancedCaCheck;
