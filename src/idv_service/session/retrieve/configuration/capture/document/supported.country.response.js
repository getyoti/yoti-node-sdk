import Validation from '../../../../../../yoti_common/validation.js';
import SupportedDocumentResponse from './supported.document.response.js';

class SupportedCountryResponse {
  /**
   * @param {object} supportedCountry
   */
  constructor(supportedCountry) {
    Validation.isString(supportedCountry.code, 'code');
    /** @private */
    this.code = supportedCountry.code;

    if (supportedCountry.supported_documents) {
      Validation.isArray(
        supportedCountry.supported_documents,
        'supported_documents',
      );
      /** @private */
      this.supportedDocuments = supportedCountry.supported_documents.map(
        (supportedDocument) => new SupportedDocumentResponse(supportedDocument),
      );
    }
  }

  /**
   * Returns the ISO Country Code of the supported country
   *
   * @return {string | null}
   */
  getCode() {
    return this.code;
  }

  /**
   * Returns a list of document types that are supported for the country code
   *
   * @return {SupportedDocumentResponse[] | null}
   */
  getSupportedDocuments() {
    return this.supportedDocuments;
  }
}

export default SupportedCountryResponse;
