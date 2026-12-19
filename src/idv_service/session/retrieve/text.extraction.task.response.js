import GeneratedTextDataCheckResponse from './generated.text.data.check.response.js';
import TaskResponse from './task.response.js';

class TextExtractionTaskResponse extends TaskResponse {
  /**
   * @returns {GeneratedTextDataCheckResponse[]}
   */
  getGeneratedTextDataChecks() {
    return this.getGeneratedChecks().filter(
      (check) => check instanceof GeneratedTextDataCheckResponse,
    );
  }
}

export default TextExtractionTaskResponse;
