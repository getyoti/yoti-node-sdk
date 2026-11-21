/**
 * Defines Extension for Share session.
 *
 * @class Extension
 */
export default class Extension {
    /**
     * @param {string} type
     * @param {*} content
     */
    constructor(type: string, content: any);
    /** @private */
    private type;
    /** @private */
    private content;
    /**
     * @returns {string} type
     */
    getType(): string;
    /**
     * @returns {*} content
     */
    getContent(): any;
    /**
     * Returns serialized data for JSON.stringify()
     */
    toJSON(): {
        type: string;
        content: any;
    };
}
