import Validation from '../../../../yoti_common/validation.js';
import DocumentFilter from './document.filter.js';
import RequiredIdDocument from './required.id.document.js';

class RequiredIdDocumentBuilder {
  /**
   * @param {DocumentFilter} filter
   *
   * @returns {this}
   */
  withFilter(filter) {
    Validation.instanceOf(filter, DocumentFilter, 'filter');
    this.filter = filter;
    return this;
  }

  /**
   * @returns {RequiredIdDocument}
   */
  build() {
    return new RequiredIdDocument(this.filter);
  }
}

export default RequiredIdDocumentBuilder;
