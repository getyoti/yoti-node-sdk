import Validation from '../../yoti_common/validation.js';
import SourceConstraint from './source.constraint.js';

/**
 * List of constraints to apply to a wanted attribute.
 *
 * @class Constraints
 */
class Constraints {
  /**
   * Set default properties.
   */
  constructor(constraints) {
    Validation.isArrayOfTypes(constraints, [SourceConstraint], 'constraints');
    /** @private */
    this.constraints = constraints;
  }

  /**
   * @returns {Array} for JSON.stringify()
   */
  toJSON() {
    return this.constraints;
  }
}

export default Constraints;
