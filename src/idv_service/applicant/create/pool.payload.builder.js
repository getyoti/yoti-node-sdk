import Validation from '../../../yoti_common/validation.js';
import PoolPayload from './pool.payload.js';

/**
 * Builder to assist the creation of {@link PoolPayload}.
 *
 * @class PoolPayloadBuilder
 */
class PoolPayloadBuilder {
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
   * Builds the {@link PoolPayload} based on the values supplied to the builder
   *
   * @returns {PoolPayload}
   */
  build() {
    return new PoolPayload(this.label);
  }
}

export default PoolPayloadBuilder;
