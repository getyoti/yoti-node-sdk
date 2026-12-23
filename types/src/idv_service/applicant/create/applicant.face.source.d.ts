export default ApplicantFaceSource;
declare class ApplicantFaceSource {
    /**
     * @param {string} sessionId
     * @param {string} mediaId
     */
    constructor(sessionId: string, mediaId: string);
    /** @private */
    private sessionId;
    /** @private */
    private mediaId;
    /**
     * Returns serialized data for JSON.stringify()
     */
    toJSON(): {
        session_id: string;
        media_id: string;
    };
}
