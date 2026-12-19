import Validation from '../../../../yoti_common/validation.js';

/**
 *
 * @class RequestedCaSources
 */
class RequestedCaSources {
  constructor(type) {
    if (new.target === RequestedCaSources) {
      throw new TypeError('RequestedCaSources cannot be instantiated');
    }

    Validation.notNullOrEmpty(type, 'type');
    Validation.isString(type, 'type');
    /** @protected */
    this.type = type;
  }
}

export default RequestedCaSources;
