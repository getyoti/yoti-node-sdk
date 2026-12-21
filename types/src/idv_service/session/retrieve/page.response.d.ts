export default PageResponse;
declare class PageResponse {
    constructor(page: any);
    /** @private */
    private captureMethod;
    /** @private */
    private media;
    /** @private */
    private frames;
    /** @private */
    private extractionImageIds;
    /**
     * @returns {string}
     */
    getCaptureMethod(): string;
    /**
     * @returns {MediaResponse}
     */
    getMedia(): MediaResponse;
    /**
     * @returns {FrameResponse[]}
     */
    getFrames(): FrameResponse[];
    /**
     * @returns {string[]}
     */
    getExtractionImageIds(): string[];
}
import MediaResponse from './media.response.js';
import FrameResponse from './frame.response.js';
