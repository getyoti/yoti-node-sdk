import Validation from '../../../../yoti_common/validation.js';
import IDVConstants from '../../../idv.constants.js';
import Objective from '../objective/objective.js';
import RequiredDocument from './required.document.js';

class RequiredSupplementaryDocument extends RequiredDocument {
  /**
   * @param {Objective} objective
   * @param {string[]} documentTypes
   * @param {string[]} countryCodes
   */
  constructor(objective, documentTypes, countryCodes) {
    super(IDVConstants.SUPPLEMENTARY_DOCUMENT);

    Validation.instanceOf(objective, Objective, 'objective');
    /** @private */
    this.objective = objective;

    if (documentTypes) {
      Validation.isArrayOfStrings(documentTypes, 'documentTypes');
      /** @private */
      this.documentTypes = documentTypes;
    }

    if (countryCodes) {
      Validation.isArrayOfStrings(countryCodes, 'countryCodes');
      /** @private */
      this.countryCodes = countryCodes;
    }
  }

  toJSON() {
    return Object.assign(super.toJSON(), {
      objective: this.objective,
      document_types: this.documentTypes,
      country_codes: this.countryCodes,
    });
  }
}

export default RequiredSupplementaryDocument;
