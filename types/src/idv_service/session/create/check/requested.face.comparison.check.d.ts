export default RequestedFaceComparisonCheck;
/**
 * Requests creation of a FaceComparisonCheck
 *
 * @class RequestedFaceComparisonCheck
 */
declare class RequestedFaceComparisonCheck extends RequestedCheck {
    /**
     * @param {RequestedFaceComparisonCheckConfig} config
     */
    constructor(config: RequestedFaceComparisonCheckConfig);
}
import RequestedCheck from './requested.check.js';
import RequestedFaceComparisonCheckConfig from './requested.face.comparison.config.js';
