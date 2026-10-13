import Validation from '../../../yoti_common/validation.js';

/**
 * Definition for the IDV Session to be created
 *
 * @class PoolDescription
 */
class PoolDescription {
  /**
   * @param {string} label
   */
  constructor(label) {
    Validation.isString(label, 'label');
    Validation.notNullOrEmpty(label, 'label');
    /** @private */
    this.label = label;
  }

  /**
   * Returns serialized data for JSON.stringify()
   */
  toJSON() {
    return {
      label: this.label,
    };
  }
}

export default PoolDescription;
