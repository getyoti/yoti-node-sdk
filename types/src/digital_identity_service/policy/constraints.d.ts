/**
 * List of constraints to apply to a wanted attribute.
 *
 * @class Constraints
 */
export default class Constraints {
    /**
     * Set default properties.
     */
    constructor(constraints: any);
    /** @private */
    private constraints;
    /**
     * Returns serialized data for JSON.stringify()
     */
    toJSON(): any;
}
