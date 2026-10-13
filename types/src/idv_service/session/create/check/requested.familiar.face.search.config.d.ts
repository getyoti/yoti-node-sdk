export default RequestedFamiliarFaceSearchConfig;
/**
 * The configuration applied when creating a RequestedFamiliarFaceSearchCheck
 *
 * @class RequestedFamiliarFaceSearchConfig
 */
declare class RequestedFamiliarFaceSearchConfig {
    /**
     * @param {string} poolId
     * @param {typeof IDVConstants.MATCH | typeof IDVConstants.NO_MATCH} approvalCriteria
     *   The value for a manual check for a given face match.
     */
    constructor(poolId: string, approvalCriteria: typeof IDVConstants.MATCH | typeof IDVConstants.NO_MATCH);
    /** @private */
    private poolId;
    /** @private */
    private approvalCriteria;
    /**
     * @returns {Object} data for JSON.stringify()
     */
    toJSON(): any;
}
import IDVConstants from '../../../idv.constants.js';
