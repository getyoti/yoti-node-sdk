import Validation from '../../../../yoti_common/validation.js';

/**
 *
 * @class RequestedCaMatchingStrategy
 */
class RequestedCaMatchingStrategy {
  constructor(type) {
    if (new.target === RequestedCaMatchingStrategy) {
      throw new TypeError('RequestedCaMatchingStrategy cannot be instantiated');
    }

    Validation.notNullOrEmpty(type, 'type');
    Validation.isString(type, 'type');
    /** @protected */
    this.type = type;
  }
}

export default RequestedCaMatchingStrategy;
