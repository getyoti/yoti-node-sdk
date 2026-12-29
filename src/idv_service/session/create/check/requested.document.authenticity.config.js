import Validation from '../../../../yoti_common/validation.js';

/**
 * The configuration applied when creating a DocumentAuthenticityCheck
 *
 * @class RequestedDocumentAuthenticityConfig
 */
class RequestedDocumentAuthenticityConfig {
  /**
   * @param {string} manualCheck
   */
  constructor(manualCheck) {
    Validation.isString(manualCheck, 'manualCheck', true);
    /** @private */
    this.manualCheck = manualCheck;
  }

  /**
   * @returns {Object} data for JSON.stringify()
   */
  toJSON() {
    return {
      manual_check: this.manualCheck,
    };
  }
}

export default RequestedDocumentAuthenticityConfig;
