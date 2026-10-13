import Validation from '../../../../yoti_common/validation.js';
import IDVConstants from '../../../idv.constants.js';

/**
 * The configuration applied when creating a RequestedFamiliarFaceSearchCheck
 *
 * @class RequestedFamiliarFaceSearchConfig
 */
class RequestedFamiliarFaceSearchConfig {
  /**
   * @param {string} poolId
   * @param {typeof IDVConstants.MATCH | typeof IDVConstants.NO_MATCH} approvalCriteria
   *   The value for a manual check for a given face match.
   */
  constructor(poolId, approvalCriteria) {
    Validation.isString(poolId, 'poolId');
    Validation.notNullOrEmpty(poolId, 'poolId');
    /** @private */
    this.poolId = poolId;

    Validation.oneOf(
      approvalCriteria,
      [IDVConstants.MATCH, IDVConstants.NO_MATCH],
      'approvalCriteria',
    );
    /** @private */
    this.approvalCriteria = approvalCriteria;
  }

  /**
   * @returns {Object} data for JSON.stringify()
   */
  toJSON() {
    return {
      pool_id: this.poolId,
      approval_criteria: this.approvalCriteria,
    };
  }
}

export default RequestedFamiliarFaceSearchConfig;
