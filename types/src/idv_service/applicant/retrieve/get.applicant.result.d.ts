export default GetApplicantResult;
/**
 * The response to a successful GetApplicant call
 *
 * @class GetApplicantResult
 */
declare class GetApplicantResult {
    /**
     * @param {Object} response
     *   The parsed JSON response.
     */
    constructor(response: any);
    /** @private */
    private id;
    /** @private */
    private pools;
    /** @private */
    private faces;
    /**
     * Returns the applicant id
     *
     * @returns {string}
     */
    getId(): string;
    /**
     * Returns the applicant pools
     *
     * @returns {PoolItemResult[]}
     */
    getPools(): PoolItemResult[];
    /**
     * Returns the applicant faces
     *
     * @returns {ApplicantFacesResult}
     */
    getFaces(): ApplicantFacesResult;
}
import PoolItemResult from '../pool.item.result.js';
import ApplicantFacesResult from '../applicant.faces.result.js';
