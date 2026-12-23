import Validation from '../../../../yoti_common/validation.js';
import { PROFILE } from '../../../idv.constants.js';
import RequestedCaSources from './requested.ca.sources.js';

/**
 *
 * @class RequestedSearchProfileSources
 */
class RequestedSearchProfileSources extends RequestedCaSources {
  /**
   * @param searchProfile {string}
   *
   */
  constructor(searchProfile) {
    super(PROFILE);
    Validation.notNullOrEmpty(searchProfile, 'searchProfile');
    Validation.isString(searchProfile, 'searchProfile');
    /** @private */
    this.searchProfile = searchProfile;
  }

  /**
   * @returns {Object} data for JSON.stringify()
   */
  toJSON() {
    return {
      type: this.type,
      search_profile: this.searchProfile,
    };
  }
}

export default RequestedSearchProfileSources;
