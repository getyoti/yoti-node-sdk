import Validation from '../../../yoti_common/validation.js';

/**
 * The response to a successful CreatePool call
 *
 * @class CreatePoolResult
 */
class CreatePoolResult {
  /**
   * @param {Object} response
   *   The parsed JSON response.
   */
  constructor(response) {
    Validation.isString(response.id, 'id');
    /** @private */
    this.id = response.id;

    Validation.isString(response.label, 'label');
    /** @private */
    this.label = response.label;
  }

  /**
   * Returns the pool's id
   *
   * @returns {string}
   */
  getId() {
    return this.id;
  }

  /**
   * Returns the pool's label
   *
   * @returns {string}
   */
  getLabel() {
    return this.label;
  }
}

export default CreatePoolResult;
