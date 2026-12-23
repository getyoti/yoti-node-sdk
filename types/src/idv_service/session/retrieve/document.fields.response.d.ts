export default DocumentFieldsResponse;
declare class DocumentFieldsResponse {
    constructor(documentFields: any);
    /** @private */
    private media;
    /**
     * @returns {MediaResponse}
     */
    getMedia(): MediaResponse;
}
import MediaResponse from './media.response.js';
