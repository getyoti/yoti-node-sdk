export default RequestedLivenessCheck;
/**
 * Requests creation of a LivenessCheck
 *
 * @class RequestedLivenessCheck
 */
declare class RequestedLivenessCheck extends RequestedCheck {
    /**
     * @param {RequestedLivenessConfig} config
     */
    constructor(config: RequestedLivenessConfig);
}
import RequestedCheck from './requested.check.js';
import RequestedLivenessConfig from './requested.liveness.config.js';
