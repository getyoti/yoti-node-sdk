import Validation from '../../../../../yoti_common/validation.js';
import DocumentFilter from '../../filters/document.filter.js';
import AdvancedIdentityProfileSchemeConfig from './advanced.identity.profile.scheme.config.js';

class AdvancedIdentityProfileSchemeConfigBuilder {
  /**
   * @param {DocumentFilter} filter
   * @returns {AdvancedIdentityProfileSchemeConfigBuilder}
   */
  withFilter(filter) {
    Validation.instanceOf(filter, DocumentFilter, 'filter');
    this.filter = filter;
    return this;
  }

  /**
   * @returns {AdvancedIdentityProfileSchemeConfig}
   */
  build() {
    return new AdvancedIdentityProfileSchemeConfig(this.filter);
  }
}

export default AdvancedIdentityProfileSchemeConfigBuilder;
