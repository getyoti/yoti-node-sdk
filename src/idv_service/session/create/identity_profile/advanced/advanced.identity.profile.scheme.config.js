import Validation from '../../../../../yoti_common/validation.js';
import DocumentFilter from '../../filters/document.filter.js';

class AdvancedIdentityProfileSchemeConfig {
  /**
   * @param {DocumentFilter} filter
   */
  constructor(filter) {
    if (filter) {
      Validation.instanceOf(filter, DocumentFilter, 'filter');
      this.filter = filter;
    }
  }

  toJSON() {
    return {
      filter: this.filter,
    };
  }
}

export default AdvancedIdentityProfileSchemeConfig;
