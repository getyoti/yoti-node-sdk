export default FrameResponse;
declare class FrameResponse {
    constructor(frame: any);
    /** @private */
    private media;
    /**
     * @returns {MediaResponse}
     */
    getMedia(): MediaResponse;
}
import MediaResponse from './media.response.js';
