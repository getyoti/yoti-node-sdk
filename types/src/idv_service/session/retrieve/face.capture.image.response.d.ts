export default FaceCaptureImageResponse;
declare class FaceCaptureImageResponse {
    constructor(image: any);
    /** @private */
    private media;
    /**
     * @return MediaResponse
     */
    getMedia(): MediaResponse;
}
import MediaResponse from './media.response.js';
