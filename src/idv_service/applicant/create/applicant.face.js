import Validation from '../../../yoti_common/validation.js';
import ApplicantFaceSource from './applicant.face.source.js';

/**
 * Definition for the applicant face to be created
 *
 * @class ApplicantFace
 */
class ApplicantFace {
  /**
   * @param {string | ApplicantFaceSource} dataOrSource
   */
  constructor(dataOrSource) {
    Validation.notNullOrEmpty(dataOrSource, 'dataOrSource');
    if (typeof dataOrSource === 'string') {
      /** @private */
      this.data = dataOrSource;
    } else {
      Validation.instanceOf(dataOrSource, ApplicantFaceSource, 'dataOrSource');
      /** @private */
      this.source = dataOrSource;
    }
  }

  /**
   * Returns serialized data for JSON.stringify()
   */
  toJSON() {
    return {
      data: this.data,
      source: this.source,
    };
  }
}

export default ApplicantFace;
