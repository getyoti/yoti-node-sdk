import Validation from '../../../yoti_common/validation.js';

/**
 * The response to a successful AddApplicantFace call
 *
 * @class AddApplicantFaceResult
 */
class AddApplicantFaceResult {
  /**
   * @param {Object} response
   *   The parsed JSON response.
   */
  constructor(response) {
    Validation.isString(response.id, 'id');
    /** @private */
    this.id = response.id;
  }

  /**
   * Returns the applicant face id
   *
   * @returns {string}
   */
  getId() {
    return this.id;
  }
}

export default AddApplicantFaceResult;
