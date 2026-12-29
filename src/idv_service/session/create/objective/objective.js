import Validation from '../../../../yoti_common/validation.js';

class Objective {
  /**
   * @param {string} type
   */
  constructor(type) {
    if (new.target === Objective) {
      throw new TypeError('Objective cannot be instantiated');
    }

    Validation.isString(type, 'type');
    /** @private */
    this.type = type;
  }

  toJSON() {
    return {
      type: this.type,
    };
  }
}

export default Objective;
