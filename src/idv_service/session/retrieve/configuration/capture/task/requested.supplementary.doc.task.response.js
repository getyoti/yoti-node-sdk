import Validation from '../../../../../../yoti_common/validation.js';
import RequestedTaskResponse from './requested.task.response.js';

class RequestedSupplementaryDocTaskResponse extends RequestedTaskResponse {
  /**
   * @param {object} requestedTask
   */
  constructor(requestedTask) {
    super();

    Validation.isString(requestedTask.type, 'type');
    this.type = requestedTask.type;

    Validation.isString(requestedTask.state, 'state');
    this.state = requestedTask.state;
  }
}

export default RequestedSupplementaryDocTaskResponse;
