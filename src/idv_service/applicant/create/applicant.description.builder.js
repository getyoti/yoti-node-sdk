import Validation from '../../../yoti_common/validation.js';
import ApplicantDescription from './applicant.description.js';
import ApplicantFace from './applicant.face.js';

/**
 * Builder to assist the creation of {@link ApplicantDescription}.
 *
 * @class ApplicantDescriptionBuilder
 */
class ApplicantDescriptionBuilder {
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
   * Builds the {@link ApplicantDescription} based on the values supplied to the builder
   *
   * @returns {ApplicantDescription}
   */
  build() {
    return new ApplicantDescription(this.applicantFace);
  }
}

export default ApplicantDescriptionBuilder;
