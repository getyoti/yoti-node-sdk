import Validation from '../../../../../../yoti_common/validation.js';

class AllowedSourceResponse {
  constructor(type) {
    const currentClass = new.target;
    if (currentClass === AllowedSourceResponse) {
      throw new Error('AllowedSourceResponse can not be instantiated');
    }

    Validation.isString(type, 'type');
    /** @private */
    this.type = type;
  }

  getType() {
    return this.type;
  }
}

export default AllowedSourceResponse;
