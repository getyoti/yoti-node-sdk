export default FaceMapResponse;
declare class FaceMapResponse {
    constructor(facemap: any);
    /** @private */
    private media;
    /**
     * @returns {MediaResponse}
     */
    getMedia(): MediaResponse;
}
import MediaResponse from './media.response.js';
