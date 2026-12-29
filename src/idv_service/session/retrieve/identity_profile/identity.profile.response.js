import Validation from '../../../../yoti_common/validation.js';
import IdentityProfileFailureReasonResponse from './identity.profile.failure.reason.response.js';
import IdentityProfileReportResponse from './identity.profile.report.response.js';

class IdentityProfileResponse {
  constructor(identityProfile) {
    Validation.isString(identityProfile.subject_id, 'subject_id', true);
    /** @private {string|undefined} */
    this.subjectId = identityProfile.subject_id;

    Validation.isString(identityProfile.result, 'result');
    /** @private {string} */
    this.result = identityProfile.result;

    if (identityProfile.failure_reason) {
      Validation.isPlainObject(
        identityProfile.failure_reason,
        'failure_reason',
      );
      /** @private {IdentityProfileFailureReasonResponse|undefined} */
      this.failureReason = new IdentityProfileFailureReasonResponse(
        identityProfile.failure_reason,
      );
    }

    if (identityProfile.identity_profile_report) {
      Validation.isPlainObject(
        identityProfile.identity_profile_report,
        'identity_profile_report',
      );
      /** @private  {IdentityProfileReportResponse|undefined} */
      this.identityProfileReport = new IdentityProfileReportResponse(
        identityProfile.identity_profile_report,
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
   * @returns {IdentityProfileReportResponse|undefined}
   */
  getIdentityProfileReport() {
    return this.identityProfileReport;
  }
}

export default IdentityProfileResponse;
