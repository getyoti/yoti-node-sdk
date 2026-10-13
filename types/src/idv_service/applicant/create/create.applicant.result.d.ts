export default CreateApplicantResult;
/**
 * The response to a successful CreateApplicant call
 *
 * @class CreateApplicantResult
 */
declare class CreateApplicantResult {
    /**
     * @param {Object} response
     *   The parsed JSON response.
     */
    constructor(response: any);
    /** @private */
    private id;
    /** @private */
    private createdAt;
    /** @private */
    private lastUpdated;
    /**
     * Returns the applicant id
     *
     * @returns {string}
     */
    getId(): string;
    /**
     * Returns the applicant creation date
     *
     * @returns {YotiDate}
     */
    getCreatedAt(): YotiDate;
    /**
     * Returns the applicant last update date
     *
     * @returns {YotiDate}
     */
    getLastUpdated(): YotiDate;
}
import YotiDate from '../../../data_type/date.js';
