import Validation from '../../../yoti_common/validation.js';
import CaSourcesResponse from './ca.sources.response.js';

class SearchProfileSourcesResponse extends CaSourcesResponse {
  constructor(sources) {
    super(sources);

    Validation.isString(sources.type, 'search_profile');
    /** @private */
    this.searchProfile = sources.search_profile;
  }

  /**
   *
   * @return {string}
   */
  getSearchProfile() {
    return this.searchProfile;
  }
}

export default SearchProfileSourcesResponse;
