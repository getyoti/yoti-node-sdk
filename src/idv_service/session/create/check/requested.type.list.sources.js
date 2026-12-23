import Validation from '../../../../yoti_common/validation.js';
import { TYPE_LIST } from '../../../idv.constants.js';
import RequestedCaSources from './requested.ca.sources.js';

/**
 *
 * @class RequestedSearchProfileSources
 */
class RequestedTypeListSources extends RequestedCaSources {
  /**
   * @param types {string[]}
   *
   */
  constructor(types = []) {
    super(TYPE_LIST);
    Validation.isArrayOfStrings(types, 'types');
    /** @private */
    this.types = types;
  }

  /**
   * @returns {Object} data for JSON.stringify()
   */
  toJSON() {
    return {
      type: this.type,
      types: this.types,
    };
  }
}

export default RequestedTypeListSources;
