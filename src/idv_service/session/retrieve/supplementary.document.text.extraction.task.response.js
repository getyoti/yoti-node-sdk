import GeneratedSupplementaryDocumentTextDataCheckResponse from './generated.supplementary.document.text.data.check.response.js';
import TaskResponse from './task.response.js';

class SupplementaryDocumentTextExtractionTaskResponse extends TaskResponse {
  /**
   * @returns {GeneratedSupplementaryDocumentTextDataCheckResponse[]}
   */
  getGeneratedTextDataChecks() {
    return this.getGeneratedChecks().filter(
      (check) =>
        check instanceof GeneratedSupplementaryDocumentTextDataCheckResponse,
    );
  }
}

export default SupplementaryDocumentTextExtractionTaskResponse;
