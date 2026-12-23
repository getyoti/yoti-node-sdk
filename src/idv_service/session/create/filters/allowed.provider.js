import Validation from '../../../../yoti_common/validation.js';

class AllowedProvider {
  /**
   * @param {string} name
   */
  constructor(name) {
    Validation.isString(name, 'name');
    /** @private */
    this.name = name;
  }

  toJSON() {
    return {
      name: this.name,
    };
  }
}

export default AllowedProvider;
