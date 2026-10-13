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
    /**
     * Returns the applicant id
     *
     * @returns {string}
     */
    getId(): string;
    /**
     * Returns the applicant pools
     *
     * @returns {array}
     */
    getPools(): any[];
}
