import Validation from '../../yoti_common/validation.js';
import Constraints from './constraints.js';
import SourceConstraint from './source.constraint.js';

/**
 * Builder for Constraints.
 *
 * @class ConstraintsBuilder
 */
export default class ConstraintsBuilder {
  /**
   * Set default properties.
   */
  constructor() {
    /** @private */
    this.constraints = [];
  }

  /**
   * @param {SourceConstraint} sourceConstraint
   * @returns this
   */
  withSourceConstraint(sourceConstraint) {
    Validation.instanceOf(sourceConstraint, SourceConstraint, 'constraint');
    this.constraints.push(sourceConstraint);
    return this;
  }

  /**
   * @returns {Constraints}
   */
  build() {
    return new Constraints(this.constraints);
  }
}
