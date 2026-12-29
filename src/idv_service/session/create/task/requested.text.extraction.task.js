import Validation from '../../../../yoti_common/validation.js';
import IDVConstants from '../../../idv.constants.js';
import RequestedTask from './requested.task.js';
import RequestedTextExtractionConfig from './requested.text.extraction.config.js';

/**
 * Requests that a TextExtractionTask be applied to each Document
 *
 * @class RequestedTextExtractionTask
 */
class RequestedTextExtractionTask extends RequestedTask {
  /**
   * @param {RequestedTextExtractionConfig} config
   */
  constructor(config) {
    Validation.instanceOf(config, RequestedTextExtractionConfig, 'config');
    super(IDVConstants.ID_DOCUMENT_TEXT_DATA_EXTRACTION, config);
  }
}

export default RequestedTextExtractionTask;
