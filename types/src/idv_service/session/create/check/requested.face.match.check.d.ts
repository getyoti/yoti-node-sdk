export default RequestedFaceMatchCheck;
/**
 * Requests creation of a FaceMatchCheck
 *
 * @class RequestedFaceMatchCheck
 */
declare class RequestedFaceMatchCheck extends RequestedCheck {
    /**
     * @param {RequestedFaceMatchCheckConfig} config
     */
    constructor(config: RequestedFaceMatchCheckConfig);
}
import RequestedCheck from './requested.check.js';
import RequestedFaceMatchCheckConfig from './requested.face.match.config.js';
