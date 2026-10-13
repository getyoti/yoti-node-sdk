export default ApplicantDescription;
/**
 * Definition for the IDV Session to be created
 *
 * @class ApplicantDescription
 */
declare class ApplicantDescription {
    /**
     * @param {ApplicantFace} applicantFace
     */
    constructor(applicantFace: ApplicantFace);
    /** @private */
    private face;
    /**
     * Returns serialized data for JSON.stringify()
     */
    toJSON(): {
        face: ApplicantFace;
    };
}
import ApplicantFace from './applicant.face.js';
