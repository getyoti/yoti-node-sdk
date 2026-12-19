export default ZoomLivenessResourceResponse;
declare class ZoomLivenessResourceResponse extends LivenessResourceResponse {
    /** @private */
    private faceMap;
    /** @private */
    private frames;
    /**
     * @returns {FaceMapResponse}
     */
    getFaceMap(): FaceMapResponse;
    /**
     * @returns {FrameResponse[]}
     */
    getFrames(): FrameResponse[];
}
import LivenessResourceResponse from './liveness.resource.response.js';
import FaceMapResponse from './face.map.response.js';
import FrameResponse from './frame.response.js';
