import Validation from '../../../../../yoti_common/validation.js';
import IdentityProfileFailureReasonResponse from '../identity.profile.failure.reason.response.js';
import AdvancedIdentityProfileReportResponse from './advanced.identity.profile.report.response.js';

class AdvancedIdentityProfileResponse {
  constructor(response) {
    Validation.isString(response.subject_id, 'subject_id', true);
    /** @private {string} */
    this.subjectId = response.subject_id || '';

    Validation.isString(response.result, 'result');
    /** @private {string} */
    this.result = response.result;

    if (response.failure_reason) {
      Validation.isPlainObject(response.failure_reason, 'failure_reason');
      /** @private {IdentityProfileFailureReasonResponse} */
      this.failureReason = new IdentityProfileFailureReasonResponse(
        response.failure_reason,
      );
    }

    if (response.identity_profile_report) {
      Validation.isPlainObject(
        response.identity_profile_report,
        'identity_profile_report',
      );
      /** @private {AdvancedIdentityProfileReportResponse} */
      this.identityProfileReport = new AdvancedIdentityProfileReportResponse(
        response.identity_profile_report,
      );
    }
  }

  /**
   * @returns {string}
   */
  getSubjectId() {
    return this.subjectId;
  }

  /**
   * @returns {string}
   */
  getResult() {
    return this.result;
  }

  /**
   * @returns {IdentityProfileFailureReasonResponse|undefined}
   */
  getFailureReason() {
    return this.failureReason;
  }

  /**
   * @returns {AdvancedIdentityProfileReportResponse|undefined}
   */
  getIdentityProfileReport() {
    return this.identityProfileReport;
  }
}

export default AdvancedIdentityProfileResponse;
