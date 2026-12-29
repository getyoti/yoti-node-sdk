import Validation from '../../../../yoti_common/validation.js';

class RequiredDocument {
  /**
   * @param {string} type
   */
  constructor(type) {
    if (new.target === RequiredDocument) {
      throw new TypeError('RequiredDocument cannot be instantiated');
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

export default RequiredDocument;
