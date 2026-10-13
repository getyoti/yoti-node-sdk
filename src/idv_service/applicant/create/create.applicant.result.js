import YotiDate from '../../../data_type/date.js';
import Validation from '../../../yoti_common/validation.js';

/**
 * The response to a successful CreateApplicant call
 *
 * @class CreateApplicantResult
 */
class CreateApplicantResult {
  /**
   * @param {Object} response
   *   The parsed JSON response.
   */
  constructor(response) {
    Validation.isString(response.id, 'id');
    /** @private */
    this.id = response.id;

    Validation.isStringDate(response.created_at, 'created_at');
    /** @private */
    this.createdAt = YotiDate.fromDateString(response.created_at);

    Validation.isStringDate(response.last_updated, 'last_updated');
    /** @private */
    this.lastUpdated = YotiDate.fromDateString(response.last_updated);

    // Add faces, pools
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
   * Returns the applicant creation date
   *
   * @returns {YotiDate}
   */
  getCreatedAt() {
    return this.createdAt;
  }

  /**
   * Returns the applicant last update date
   *
   * @returns {YotiDate}
   */
  getLastUpdated() {
    return this.lastUpdated;
  }
}

export default CreateApplicantResult;
