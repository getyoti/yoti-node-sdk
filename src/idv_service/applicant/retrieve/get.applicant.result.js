import Validation from '../../../yoti_common/validation.js';

/**
 * The response to a successful GetApplicant call
 *
 * @class GetApplicantResult
 */
class GetApplicantResult {
  /**
   * @param {Object} response
   *   The parsed JSON response.
   */
  constructor(response) {
    /**
     *  response
     *  {
     *     id: '65a6891d-4828-4262-8697-58d5887f73d8',
     *     faces: {
     *       archetype_face: '69e6e804-c8d4-42a7-924a-1c3e9274b8f8',
     *       faces: []
     *     },
     *     pools: []
     *   },
     */

    Validation.isString(response.id, 'id');
    /** @private */
    this.id = response.id;
    //
    Validation.isArray(response.pools, 'pools');
    /** @private */
    this.pools = response.pools;

    // TODO faces
  }

  /**
   * Returns the applicant id
   *
   * @returns {string}
   */
  getId() {
    return this.id;
  }

  /**
   * Returns the applicant pools
   *
   * @returns {array}
   */
  getPools() {
    return this.pools;
  }
}

export default GetApplicantResult;
