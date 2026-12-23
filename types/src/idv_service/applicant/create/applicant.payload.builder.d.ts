export default ApplicantPayloadBuilder;
/**
 * Builder to assist the creation of {@link ApplicantPayload}.
 *
 * @class ApplicantPayloadBuilder
 */
declare class ApplicantPayloadBuilder {
    /**
     * Sets the applicant face
     *
     * @param {ApplicantFace} applicantFace
     *
     * @returns {this}
     */
    withApplicantFace(applicantFace: ApplicantFace): this;
    applicantFace: ApplicantFace;
    /**
     * Builds the {@link ApplicantPayload} based on the values supplied to the builder
     *
     * @returns {ApplicantPayload}
     */
    build(): ApplicantPayload;
}
import ApplicantFace from './applicant.face.js';
import ApplicantPayload from './applicant.payload.js';
