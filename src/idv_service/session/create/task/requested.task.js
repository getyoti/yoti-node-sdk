import Validation from '../../../../yoti_common/validation.js';

/**
 * Requests creation of a Task to be performed on each document
 *
 * @class RequestedTask
 */
class RequestedTask {
  /**
   * @param {string} type
   *   The type of the Task to create
   * @param {*} config
   *   Configuration to apply to the Task
   */
  constructor(type, config) {
    if (new.target === RequestedTask) {
      throw new TypeError('RequestedTask cannot be instantiated');
    }

    Validation.isString(type, 'type');
    /** @private */
    this.type = type;

    /** @private */
    this.config = config;
  }

  /**
   * @returns {Object} data for JSON.stringify()
   */
  toJSON() {
    return {
      type: this.type,
      config: this.config,
    };
  }
}

export default RequestedTask;
