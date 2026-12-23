import Validation from '../../../yoti_common/validation.js';
import ApplicantFacesResult from '../applicant.faces.result.js';
import PoolItemResult from '../pool.item.result.js';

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
    Validation.isString(response.id, 'id');
    /** @private */
    this.id = response.id;

    Validation.isArray(response.pools, 'pools');
    /** @private */
    this.pools = response.pools.map((pool) => new PoolItemResult(pool));

    Validation.isPlainObject(response.faces, 'faces');
    /** @private */
    this.faces = new ApplicantFacesResult(response.faces);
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
   * @returns {PoolItemResult[]}
   */
  getPools() {
    return this.pools;
  }

  /**
   * Returns the applicant faces
   *
   * @returns {ApplicantFacesResult}
   */
  getFaces() {
    return this.faces;
  }
}

export default GetApplicantResult;
