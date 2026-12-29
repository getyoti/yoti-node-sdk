import Validation from '../../../../yoti_common/validation.js';
import IDVConstants from '../../../idv.constants.js';
import RequestedSupplementaryTextExtractionConfig from './requested.supplementary.doc.text.extraction.config.js';
import RequestedTask from './requested.task.js';

/**
 * Requests that a SupplementaryTextExtractionTask be applied to each Document
 *
 * @class RequestedSupplementaryDocTextExtractionTask
 */
class RequestedSupplementaryDocTextExtractionTask extends RequestedTask {
  /**
   * @param {RequestedSupplementaryTextExtractionConfig} config
   */
  constructor(config) {
    Validation.instanceOf(
      config,
      RequestedSupplementaryTextExtractionConfig,
      'config',
    );
    super(IDVConstants.SUPPLEMENTARY_DOCUMENT_TEXT_DATA_EXTRACTION, config);
  }
}

export default RequestedSupplementaryDocTextExtractionTask;
