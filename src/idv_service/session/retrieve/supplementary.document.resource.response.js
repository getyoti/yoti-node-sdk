import Validation from '../../../yoti_common/validation.js';
import DocumentFieldsResponse from './document.fields.response.js';
import FileResponse from './file.response.js';
import PageResponse from './page.response.js';
import ResourceResponse from './resource.response.js';
import SupplementaryDocumentTextExtractionTaskResponse from './supplementary.document.text.extraction.task.response.js';

class SupplementaryDocumentResourceResponse extends ResourceResponse {
  constructor(resource) {
    super(resource);

    Validation.isString(resource.document_type, 'document_type', true);
    /** @private */
    this.documentType = resource.document_type;

    Validation.isString(resource.issuing_country, 'issuing_country', true);
    /** @private */
    this.issuingCountry = resource.issuing_country;

    if (resource.pages) {
      Validation.isArray(resource.pages, 'pages');
      /** @private */
      this.pages = resource.pages.map((page) => new PageResponse(page));
    } else {
      /** @private */
      this.pages = [];
    }

    if (resource.document_fields) {
      /** @private */
      this.documentFields = new DocumentFieldsResponse(
        resource.document_fields,
      );
    }

    if (resource.file) {
      /** @private */
      this.file = new FileResponse(resource.file);
    }
  }

  /**
   * @returns {SupplementaryDocumentTextExtractionTaskResponse[]}
   */
  getTextExtractionTasks() {
    return this.getTasks().filter(
      (task) => task instanceof SupplementaryDocumentTextExtractionTaskResponse,
    );
  }

  /**
   * @returns {string}
   */
  getDocumentType() {
    return this.documentType;
  }

  /**
   * @returns {string}
   */
  getIssuingCountry() {
    return this.issuingCountry;
  }

  /**
   * @returns {PageResponse[]}
   */
  getPages() {
    return this.pages;
  }

  /**
   * @returns {DocumentFieldsResponse}
   */
  getDocumentFields() {
    return this.documentFields;
  }

  /**
   * @returns {FileResponse}
   */
  getDocumentFile() {
    return this.file;
  }
}

export default SupplementaryDocumentResourceResponse;
