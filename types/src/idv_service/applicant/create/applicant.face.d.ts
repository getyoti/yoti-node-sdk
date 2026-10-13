export default ApplicantFace;
/**
 * Definition for the IDV Session to be created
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
        source: ApplicantFaceSource;
        data?: undefined;
    } | {
        data: string;
        source?: undefined;
    };
}
import ApplicantFaceSource from './applicant.face.source.js';
