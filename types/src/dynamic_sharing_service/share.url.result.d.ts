/**
 * The share result, containing the share URL
 * and ref ID.
 *
 * @class ShareUrlResult
 */
export default class ShareUrlResult {
    /**
     * @param {Object} response
     */
    constructor(response: any);
    /** @private */
    private shareUrl;
    /** @private */
    private refId;
    /**
     * The URL that the 3rd party should use for the share.
     *
     * @returns {string} The share URL
     */
    getShareUrl(): string;
    /**
     * Get the Yoti reference id for the share.
     *
     * @returns {string} reference id for the share
     */
    getRefId(): string;
}
