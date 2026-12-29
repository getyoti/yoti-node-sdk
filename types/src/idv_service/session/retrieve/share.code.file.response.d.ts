export default ShareCodeFileResponse;
declare class ShareCodeFileResponse {
    constructor(file: any);
    /** @private */
    private media;
    /**
     * @return MediaResponse
     */
    getMedia(): MediaResponse;
}
import MediaResponse from './media.response.js';
