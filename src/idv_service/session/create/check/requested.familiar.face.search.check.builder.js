import Validation from '../../../../yoti_common/validation.js';
import IDVConstants from '../../../idv.constants.js';
import RequestedFamiliarFaceSearchCheck from './requested.familiar.face.search.check.js';
import RequestedFamiliarFaceSearchConfig from './requested.familiar.face.search.config.js';

/**
 * Builder to assist creation of {@link RequestedFamiliarFaceSearchCheck}.
 *
 * @class RequestedFamiliarFaceSearchCheckBuilder
 */
class RequestedFamiliarFaceSearchCheckBuilder {
  /**
   * Sets pool id
   *
   * @param {string} poolId
   *
   * @returns {this}
   */
  withPoolId(poolId) {
    Validation.notNullOrEmpty(poolId, 'poolId');
    Validation.isString(poolId, 'poolId');
    /** @private */
    this.poolId = poolId;
    return this;
  }

  /**
   * Sets the approval criteria
   *
   * @param {typeof IDVConstants.MATCH | typeof IDVConstants.NO_MATCH} approvalCriteria
   *
   * @returns {this}
   */
  withApprovalCriteria(approvalCriteria) {
    Validation.oneOf(
      approvalCriteria,
      [IDVConstants.MATCH, IDVConstants.NO_MATCH],
      'approvalCriteria',
    );
    /** @private */
    this.approvalCriteria = approvalCriteria;
    return this;
  }

  /**
   * Build a {@link RequestedFamiliarFaceSearchCheck} using the values supplied to the builder
   *
   * @returns {RequestedFamiliarFaceSearchCheck}
   */
  build() {
    Validation.notNullOrEmpty(this.poolId, 'poolId');
    Validation.notNullOrEmpty(this.approvalCriteria, 'approvalCriteria');

    const config = new RequestedFamiliarFaceSearchConfig(
      this.poolId,
      this.approvalCriteria,
    );
    return new RequestedFamiliarFaceSearchCheck(config);
  }
}

export default RequestedFamiliarFaceSearchCheckBuilder;
