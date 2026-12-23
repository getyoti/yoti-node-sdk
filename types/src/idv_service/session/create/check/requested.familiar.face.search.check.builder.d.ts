export default RequestedFamiliarFaceSearchCheckBuilder;
/**
 * Builder to assist creation of {@link RequestedFamiliarFaceSearchCheck}.
 *
 * @class RequestedFamiliarFaceSearchCheckBuilder
 */
declare class RequestedFamiliarFaceSearchCheckBuilder {
    /**
     * Sets pool id
     *
     * @param {string} poolId
     *
     * @returns {this}
     */
    withPoolId(poolId: string): this;
    /** @private */
    private poolId;
    /**
     * Sets the approval criteria
     *
     * @param {typeof IDVConstants.MATCH | typeof IDVConstants.NO_MATCH} approvalCriteria
     *
     * @returns {this}
     */
    withApprovalCriteria(approvalCriteria: typeof IDVConstants.MATCH | typeof IDVConstants.NO_MATCH): this;
    /** @private */
    private approvalCriteria;
    /**
     * Build a {@link RequestedFamiliarFaceSearchCheck} using the values supplied to the builder
     *
     * @returns {RequestedFamiliarFaceSearchCheck}
     */
    build(): RequestedFamiliarFaceSearchCheck;
}
import IDVConstants from '../../../idv.constants.js';
import RequestedFamiliarFaceSearchCheck from './requested.familiar.face.search.check.js';
