export default AddApplicantFaceResult;
/**
 * The response to a successful AddApplicantFace call
 *
 * @class AddApplicantFaceResult
 */
declare class AddApplicantFaceResult {
    /**
     * @param {Object} response
     *   The parsed JSON response.
     */
    constructor(response: any);
    /** @private */
    private id;
    /**
     * Returns the applicant face id
     *
     * @returns {string}
     */
    getId(): string;
}
