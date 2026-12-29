import Validation from '../../../../../yoti_common/validation.js';
import DocumentRestriction from './document.restriction.js';

class DocumentRestrictionBuilder {
  withDocumentTypes(documentTypes) {
    Validation.isArrayOfStrings(documentTypes, 'documentType');
    this.documentTypes = documentTypes;
    return this;
  }

  withCountries(countryCodes) {
    Validation.isArrayOfStrings(countryCodes, 'countryCode');
    this.countryCodes = countryCodes;
    return this;
  }

  build() {
    return new DocumentRestriction(this.countryCodes, this.documentTypes);
  }
}

export default DocumentRestrictionBuilder;
