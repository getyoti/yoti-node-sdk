import Validation from '../../../yoti_common/validation.js';
import ApplicantFaceSource from './applicant.face.source.js';

/**
 * Definition for the IDV Session to be created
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
    if (this.source) {
      return { source: this.source };
    }

    if (this.data) {
      return { data: this.data };
    }

    return null;
  }
}

export default ApplicantFace;
