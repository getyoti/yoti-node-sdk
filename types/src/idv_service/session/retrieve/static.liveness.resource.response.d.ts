export default StaticLivenessResourceResponse;
declare class StaticLivenessResourceResponse extends LivenessResourceResponse {
    /** @private */
    private captureType;
    /** @private */
    private image;
    /**
     * @returns {string}
     */
    getCaptureType(): string;
    /**
     * @returns {MediaResponse}
     */
    getImage(): MediaResponse;
}
import LivenessResourceResponse from './liveness.resource.response.js';
import MediaResponse from './media.response.js';
