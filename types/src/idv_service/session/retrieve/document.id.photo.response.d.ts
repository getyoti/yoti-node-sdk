export default DocumentIdPhotoResponse;
declare class DocumentIdPhotoResponse {
    constructor(documentFields: any);
    /** @private */
    private media;
    /**
     * @returns {MediaResponse}
     */
    getMedia(): MediaResponse;
}
import MediaResponse from './media.response.js';
