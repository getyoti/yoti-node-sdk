import Validation from '../../../../yoti_common/validation.js';
import IDVConstants from '../../../idv.constants.js';
import RequestedCheck from './requested.check.js';
import RequestedDocumentAuthenticityConfig from './requested.document.authenticity.config.js';

/**
 * Requests creation of a DocumentAuthenticityCheck
 *
 * @class RequestedDocumentAuthenticityCheck
 */
class RequestedDocumentAuthenticityCheck extends RequestedCheck {
  /**
   * @param {RequestedDocumentAuthenticityConfig} config
   */
  constructor(config) {
    Validation.instanceOf(
      config,
      RequestedDocumentAuthenticityConfig,
      'config',
    );
    super(IDVConstants.ID_DOCUMENT_AUTHENTICITY, config);
  }
}

export default RequestedDocumentAuthenticityCheck;
