export default PoolDescription;
/**
 * Definition for the IDV Session to be created
 *
 * @class PoolDescription
 */
declare class PoolDescription {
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
