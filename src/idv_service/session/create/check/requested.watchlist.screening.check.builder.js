import Validation from '../../../../yoti_common/validation.js';
import IDVConstants from '../../../idv.constants.js';
import RequestedWatchlistScreeningCheck from './requested.watchlist.screening.check.js';
import RequestedWatchlistScreeningConfig from './requested.watchlist.screening.config.js';

/**
 * Builder to assist the creation of {@link RequestedWatchlistScreeningCheck}.
 *
 * @class RequestedWatchlistScreeningCheckBuilder
 */
class RequestedWatchlistScreeningCheckBuilder {
  constructor() {
    /** @private */
    this.categories = [];
  }

  /**
   * Adds ADVERSE_MEDIA to the list of categories used for watchlist screening
   *
   * @returns {this}
   */
  withAdverseMediaCategory() {
    return this.withCategory(IDVConstants.ADVERSE_MEDIA);
  }

  /**
   * Adds SANCTIONS to the list of categories used for watchlist screening
   *
   * @returns {this}
   */
  withSanctionsCategory() {
    return this.withCategory(IDVConstants.SANCTIONS);
  }

  /**
   * Adds a category to the list of categories used for watchlist screening
   *
   * @param {string} category
   *
   * @returns {this}
   */
  withCategory(category) {
    Validation.isString(category, 'category');
    Validation.notNullOrEmpty(category, 'category');
    this.categories.push(category);
    return this;
  }

  build() {
    const config = new RequestedWatchlistScreeningConfig(this.categories);
    return new RequestedWatchlistScreeningCheck(config);
  }
}

export default RequestedWatchlistScreeningCheckBuilder;
