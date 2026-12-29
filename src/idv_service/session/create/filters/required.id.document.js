import Validation from '../../../../yoti_common/validation.js';
import IDVConstants from '../../../idv.constants.js';
import DocumentFilter from './document.filter.js';
import RequiredDocument from './required.document.js';

class RequiredIdDocument extends RequiredDocument {
  /**
   * @param {DocumentFilter} filter
   */
  constructor(filter) {
    super(IDVConstants.ID_DOCUMENT);

    if (filter) {
      Validation.instanceOf(filter, DocumentFilter, 'filter');
      /** @private */
      this.filter = filter;
    }
  }

  toJSON() {
    const json = super.toJSON();
    json.filter = this.filter;
    return json;
  }
}

export default RequiredIdDocument;
