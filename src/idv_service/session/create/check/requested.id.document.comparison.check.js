import Validation from '../../../../yoti_common/validation.js';
import IDVConstants from '../../../idv.constants.js';
import RequestedCheck from './requested.check.js';
import RequestedIdDocumentComparisonConfig from './requested.id.document.comparison.config.js';

/**
 * @class RequestedIdDocumentComparisonCheck
 */
class RequestedIdDocumentComparisonCheck extends RequestedCheck {
  /**
   * @param {RequestedIdDocumentComparisonConfig} config
   */
  constructor(config) {
    Validation.instanceOf(
      config,
      RequestedIdDocumentComparisonConfig,
      'config',
    );
    super(IDVConstants.ID_DOCUMENT_COMPARISON, config);
  }
}

export default RequestedIdDocumentComparisonCheck;
