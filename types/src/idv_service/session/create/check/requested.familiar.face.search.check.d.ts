export default RequestedFamiliarFaceSearchCheck;
/**
 * Requests creation of a FamiliarFaceSearchCheck
 *
 * @class RequestedFamiliarFaceSearchCheck
 */
declare class RequestedFamiliarFaceSearchCheck extends RequestedCheck {
    /**
     * @param {RequestedFamiliarFaceSearchConfig} config
     */
    constructor(config: RequestedFamiliarFaceSearchConfig);
}
import RequestedCheck from './requested.check.js';
import RequestedFamiliarFaceSearchConfig from './requested.familiar.face.search.config.js';
