import Validation from '../../../../yoti_common/validation.js';
import IDVConstants from '../../../idv.constants.js';
import RequestedCheck from './requested.check.js';
import RequestedWatchlistScreeningConfig from './requested.watchlist.screening.config.js';

/**
 * @class RequestedWatchlistScreeningCheck
 */
class RequestedWatchlistScreeningCheck extends RequestedCheck {
  /**
   * @param {RequestedWatchlistScreeningConfig} config
   */
  constructor(config) {
    Validation.instanceOf(config, RequestedWatchlistScreeningConfig, 'config');
    super(IDVConstants.WATCHLIST_SCREENING, config);
  }
}

export default RequestedWatchlistScreeningCheck;
