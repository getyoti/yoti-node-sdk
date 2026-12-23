import Validation from '../../../yoti_common/validation.js';
import { WITH_CUSTOM_ACCOUNT, WITH_YOTI_ACCOUNT } from '../../idv.constants.js';
import CaMatchingStrategyResponse from './ca.matching.strategy.response.js';
import CaSourcesResponse from './ca.sources.response.js';
import ExactMatchingStrategyResponse from './exact.matching.strategy.response.js';
import FuzzyMatchingStrategyResponse from './fuzzy.matching.strategy.response.js';
import SearchProfileSourcesResponse from './search.profile.sources.response.js';
import TypeListSourcesResponse from './type.list.sources.response.js';
import WatchlistSearchConfigResponse from './watchlist.search.config.response.js';

const CaSourcesResponseClassesByType = {
  [CaSourcesResponse.types.PROFILE]: SearchProfileSourcesResponse,
  [CaSourcesResponse.types.TYPE_LIST]: TypeListSourcesResponse,
};

const CaMatchingStrategyResponseClassesByType = {
  [CaMatchingStrategyResponse.types.EXACT]: ExactMatchingStrategyResponse,
  [CaMatchingStrategyResponse.types.FUZZY]: FuzzyMatchingStrategyResponse,
};

const types = {
  WITH_YOTI_ACCOUNT,
  WITH_CUSTOM_ACCOUNT,
};

class WatchlistAdvancedCaSearchConfigResponse extends WatchlistSearchConfigResponse {
  constructor(searchConfig) {
    const currentClass = new.target;
    if (currentClass === WatchlistAdvancedCaSearchConfigResponse) {
      throw new Error(
        'WatchlistAdvancedCaSearchConfigResponse can not be instantiated',
      );
    }
    super();
    Validation.isString(searchConfig.type, 'type');
    Validation.oneOf(searchConfig.type, Object.keys(types), 'type');
    /** @private */
    this.type = searchConfig.type;

    Validation.isBoolean(searchConfig.remove_deceased, 'remove_deceased');
    /** @private */
    this.removeDeceased = searchConfig.remove_deceased;

    Validation.isBoolean(searchConfig.share_url, 'share_url');
    /** @private */
    this.shareUrl = searchConfig.share_url;

    if (searchConfig.sources) {
      const CaSourcesResponseClass =
        CaSourcesResponseClassesByType[searchConfig.sources.type];
      if (CaSourcesResponseClass) {
        /** @private */
        this.sources = new CaSourcesResponseClass(searchConfig.sources);
      }
    }

    if (searchConfig.matching_strategy) {
      const CaMatchingStrategyResponseClass =
        CaMatchingStrategyResponseClassesByType[
          searchConfig.matching_strategy.type
        ];
      if (CaMatchingStrategyResponseClass) {
        /** @private */
        this.matchingStrategy = new CaMatchingStrategyResponseClass(
          searchConfig.matching_strategy,
        );
      }
    }
  }

  /**
   * @returns {string}
   */
  getType() {
    return this.type;
  }

  /**
   * @returns {boolean}
   */
  isRemoveDeceased() {
    return this.removeDeceased;
  }

  /**
   * @returns {boolean}
   */
  isShareUrl() {
    return this.shareUrl;
  }

  /**
   * @returns {CaSourcesResponse}
   */
  getSources() {
    return this.sources;
  }

  /**
   * @returns {CaMatchingStrategyResponse}
   */
  getMatchingStrategy() {
    return this.matchingStrategy;
  }
}

WatchlistAdvancedCaSearchConfigResponse.types = types;

export default WatchlistAdvancedCaSearchConfigResponse;
