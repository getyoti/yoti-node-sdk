import Validation from '../../../yoti_common/validation.js';

/**
 * The response to a successful GetPool call
 *
 * @class GetPoolResult
 */
class GetPoolResult {
  /**
   * @param {Object} response
   *   The parsed JSON response.
   */
  constructor(response) {
    Validation.isString(response.label, 'label');
    /** @private */
    this.label = response.label;

    Validation.isArrayOfStrings(response.applicants, 'applicants');
    /** @private */
    this.applicants = response.applicants;
  }

  /**
   * Returns the pool label
   *
   * @returns {string}
   */
  getLabel() {
    return this.label;
  }

  /**
   * Returns the pool applicants
   *
   * @returns {string[]}
   */
  getApplicants() {
    return this.applicants;
  }
}

export default GetPoolResult;
