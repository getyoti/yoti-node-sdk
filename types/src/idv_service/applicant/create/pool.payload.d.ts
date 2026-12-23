export default PoolPayload;
/**
 * Definition for the pool to be created
 *
 * @class PoolPayload
 */
declare class PoolPayload {
    /**
     * @param {string} label
     */
    constructor(label: string);
    /** @private */
    private label;
    /**
     * Returns serialized data for JSON.stringify()
     */
    toJSON(): {
        label: string;
    };
}
