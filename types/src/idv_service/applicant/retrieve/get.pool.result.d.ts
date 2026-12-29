export default GetPoolResult;
/**
 * The response to a successful GetPool call
 *
 * @class GetPoolResult
 */
declare class GetPoolResult {
    /**
     * @param {Object} response
     *   The parsed JSON response.
     */
    constructor(response: any);
    /** @private */
    private label;
    /** @private */
    private applicants;
    /**
     * Returns the pool label
     *
     * @returns {string}
     */
    getLabel(): string;
    /**
     * Returns the pool applicants
     *
     * @returns {string[]}
     */
    getApplicants(): string[];
}
