export default ApplicantFace;
/**
 * Definition for the applicant face to be created
 *
 * @class ApplicantFace
 */
declare class ApplicantFace {
    /**
     * @param {string | ApplicantFaceSource} dataOrSource
     */
    constructor(dataOrSource: string | ApplicantFaceSource);
    /** @private */
    private data;
    /** @private */
    private source;
    /**
     * Returns serialized data for JSON.stringify()
     */
    toJSON(): {
        data: string;
        source: ApplicantFaceSource;
    };
}
import ApplicantFaceSource from './applicant.face.source.js';
