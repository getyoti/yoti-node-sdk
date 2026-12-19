/**
 * Builder for Constraints.
 *
 * @class ConstraintsBuilder
 */
export default class ConstraintsBuilder {
    /** @private */
    private constraints;
    /**
     * @param {SourceConstraint} sourceConstraint
     * @returns this
     */
    withSourceConstraint(sourceConstraint: SourceConstraint): this;
    /**
     * @returns {Constraints}
     */
    build(): Constraints;
}
import SourceConstraint from './source.constraint.js';
import Constraints from './constraints.js';
