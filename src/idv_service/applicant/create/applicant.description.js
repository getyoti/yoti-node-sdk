import Validation from '../../../yoti_common/validation.js';
import ApplicantFace from './applicant.face.js';

/**
 * Definition for the applicant to be created
 *
 * @class ApplicantDescription
 */
class ApplicantDescription {
  /**
   * @param {ApplicantFace} [applicantFace]
   */
  constructor(applicantFace) {
    if (applicantFace) {
      Validation.instanceOf(applicantFace, ApplicantFace, 'applicantFace');
      /** @private */
      this.face = applicantFace;
    }
  }

  /**
   * Returns serialized data for JSON.stringify()
   */
  toJSON() {
    return {
      face: this.face,
    };
  }
}

export default ApplicantDescription;
