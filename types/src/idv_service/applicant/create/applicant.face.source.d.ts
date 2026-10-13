export default ApplicantFaceSource;
/**
 * @param {string} sessionId
 * @param {string} mediaId
 */
declare class ApplicantFaceSource {
    constructor(sessionId: any, mediaId: any);
    /** @private */
    private sessionId;
    /** @private */
    private mediaId;
    /**
     * Returns serialized data for JSON.stringify()
     */
    toJSON(): {
        session_id: any;
        media_id: any;
    };
}
