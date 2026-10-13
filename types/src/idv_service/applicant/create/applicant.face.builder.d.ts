export default ApplicantFaceBuilder;
/**
 * Builder to assist the creation of {@link ApplicantFace}.
 *
 * @class ApplicantFaceBuilder
 */
declare class ApplicantFaceBuilder {
    /**
     * Sets directly the face from image
     *
     * @param {string} data The base64 encoded image
     *
     * @returns {this}
     */
    withData(data: string): this;
    data: string;
    /**
     * Sets the source of the face
     *
     * @param {ApplicantFaceSource} source
     *
     * @returns {this}
     */
    withApplicantFaceSource(source: ApplicantFaceSource): this;
    source: ApplicantFaceSource;
    /**
     * Builds the {@link ApplicantFace} based on the values supplied to the builder
     *
     * @returns {ApplicantFace}
     */
    build(): ApplicantFace;
}
import ApplicantFaceSource from './applicant.face.source.js';
import ApplicantFace from './applicant.face.js';
