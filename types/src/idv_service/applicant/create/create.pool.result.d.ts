export default CreatePoolResult;
/**
 * The response to a successful CreatePool call
 *
 * @class CreatePoolResult
 */
declare class CreatePoolResult {
    /**
     * @param {Object} response
     *   The parsed JSON response.
     */
    constructor(response: any);
    /** @private */
    private id;
    /** @private */
    private label;
    /**
     * Returns the pool's id
     *
     * @returns {string}
     */
    getId(): string;
    /**
     * Returns the pool's label
     *
     * @returns {string}
     */
    getLabel(): string;
}
