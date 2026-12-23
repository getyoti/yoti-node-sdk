import Validation from '../../../yoti_common/validation.js';
import ApplicantFace from './applicant.face.js';
import ApplicantPayload from './applicant.payload.js';

/**
 * Builder to assist the creation of {@link ApplicantPayload}.
 *
 * @class ApplicantPayloadBuilder
 */
class ApplicantPayloadBuilder {
  /**
   * Sets the applicant face
   *
   * @param {ApplicantFace} applicantFace
   *
   * @returns {this}
   */
  withApplicantFace(applicantFace) {
    Validation.instanceOf(applicantFace, ApplicantFace, 'applicantFace');
    this.applicantFace = applicantFace;
    return this;
  }

  /**
   * Builds the {@link ApplicantPayload} based on the values supplied to the builder
   *
   * @returns {ApplicantPayload}
   */
  build() {
    return new ApplicantPayload(this.applicantFace);
  }
}

export default ApplicantPayloadBuilder;
