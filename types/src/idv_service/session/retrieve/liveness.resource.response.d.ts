export default LivenessResourceResponse;
declare class LivenessResourceResponse extends ResourceResponse {
    /** @private */
    private livenessType;
    /**
     * @returns {string}
     */
    getLivenessType(): string;
}
import ResourceResponse from './resource.response.js';
