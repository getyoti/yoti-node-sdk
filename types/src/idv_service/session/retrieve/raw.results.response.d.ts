export default RawResultsResponse;
declare class RawResultsResponse {
    constructor(rawResults: any);
    /** @private */
    private media;
    /**
     * @returns {MediaResponse}
     */
    getMedia(): MediaResponse;
}
import MediaResponse from './media.response.js';
