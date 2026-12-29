export default ApplicantFaceSourceBuilder;
/**
 * Builder to assist the creation of {@link ApplicantFaceSource}.
 *
 * @class ApplicantFaceSourceBuilder
 */
declare class ApplicantFaceSourceBuilder {
    /**
     * Sets the session id
     *
     * @param {string} sessionId
     *
     * @returns {this}
     */
    withSessionId(sessionId: string): this;
    sessionId: string;
    /**
     * Sets the media id
     *
     * @param {string} mediaId
     *
     * @returns {this}
     */
    withMediaId(mediaId: string): this;
    mediaId: string;
    /**
     * Builds the {@link ApplicantFaceSource} based on the values supplied to the builder
     *
     * @returns {ApplicantFaceSource}
     */
    build(): ApplicantFaceSource;
}
import ApplicantFaceSource from './applicant.face.source.js';
