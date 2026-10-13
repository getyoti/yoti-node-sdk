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
     * @param {number} sessionId
     *
     * @returns {this}
     */
    withSessionId(sessionId: number): this;
    sessionId: number;
    /**
     * Sets the media id
     *
     * @param {number} mediaId
     *
     * @returns {this}
     */
    withMediaId(mediaId: number): this;
    mediaId: number;
    /**
     * Builds the {@link ApplicantFaceSource} based on the values supplied to the builder
     *
     * @returns {ApplicantFaceSource}
     */
    build(): ApplicantFaceSource;
}
import ApplicantFaceSource from './applicant.face.source.js';
