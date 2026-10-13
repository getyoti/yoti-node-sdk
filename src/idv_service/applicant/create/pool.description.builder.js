import Validation from '../../../yoti_common/validation.js';
import PoolDescription from './pool.description.js';

/**
 * Builder to assist the creation of {@link PoolDescription}.
 *
 * @class PoolDescriptionBuilder
 */
class PoolDescriptionBuilder {
  /**
   * Sets the label
   *
   * @param {string} label
   *
   * @returns {this}
   */
  withLabel(label) {
    Validation.isString(label, 'label');
    Validation.notNullOrEmpty(label, 'label');
    this.label = label;
    return this;
  }

  /**
   * Builds the {@link PoolDescription} based on the values supplied to the builder
   *
   * @returns {PoolDescription}
   */
  build() {
    return new PoolDescription(this.label);
  }
}

export default PoolDescriptionBuilder;
