export default ApplicantDescriptionBuilder;
/**
 * Builder to assist the creation of {@link ApplicantDescription}.
 *
 * @class ApplicantDescriptionBuilder
 */
declare class ApplicantDescriptionBuilder {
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
     * Builds the {@link ApplicantDescription} based on the values supplied to the builder
     *
     * @returns {ApplicantDescription}
     */
    build(): ApplicantDescription;
}
import ApplicantFace from './applicant.face.js';
import ApplicantDescription from './applicant.description.js';
