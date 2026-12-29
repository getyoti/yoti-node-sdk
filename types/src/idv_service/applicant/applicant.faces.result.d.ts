export default ApplicantFacesResult;
/**
 *
 * @class ApplicantFacesResult
 */
declare class ApplicantFacesResult {
    /**
     * @param {Object} response
     *   The parsed JSON response.
     */
    constructor(response: any);
    /** @private */
    private archetypeFace;
    /** @private */
    private faces;
    /**
     * @returns {string|undefined}
     */
    getArchetypeFace(): string | undefined;
    /**
     * @returns {string[]}
     */
    getFaces(): string[];
}
