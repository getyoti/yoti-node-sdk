import Validation from '../../../../yoti_common/validation.js';
import IdentityProfileRequirementsNotMetDetailResponse from './identity.profile.requirements.not.met.detail.response.js';

class IdentityProfileFailureReasonResponse {
  constructor(failureReason) {
    Validation.isString(failureReason.reason_code, 'reason code');
    /** @private {string} */
    this.reasonCode = failureReason.reason_code;

    /** @private {IdentityProfileRequirementsNotMetDetailResponse[]} */
    this.requirementsNotMetDetails = [];

    const { requirements_not_met_details: requirementsNotMetDetails } =
      failureReason;
    if (requirementsNotMetDetails) {
      Validation.isArray(
        requirementsNotMetDetails,
        'requirements not met details',
      );

      this.requirementsNotMetDetails = requirementsNotMetDetails.map(
        (requirementsNotMetDetail) =>
          new IdentityProfileRequirementsNotMetDetailResponse(
            requirementsNotMetDetail,
          ),
      );
    }
  }

  /**
   * @returns {string}
   */
  getReasonCode() {
    return this.reasonCode;
  }

  /**
   * @returns {IdentityProfileRequirementsNotMetDetailResponse[]}
   */
  getRequirementsNotMetDetails() {
    return this.requirementsNotMetDetails;
  }
}

export default IdentityProfileFailureReasonResponse;
