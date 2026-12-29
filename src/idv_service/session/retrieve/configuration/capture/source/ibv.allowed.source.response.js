import IDVConstants from '../../../../../idv.constants.js';
import AllowedSourceResponse from './allowed.source.response.js';

class IbvAllowedSourceResponse extends AllowedSourceResponse {
  constructor() {
    super(IDVConstants.IBV);
  }
}

export default IbvAllowedSourceResponse;
