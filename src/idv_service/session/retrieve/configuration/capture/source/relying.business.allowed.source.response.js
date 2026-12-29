import IDVConstants from '../../../../../idv.constants.js';
import AllowedSourceResponse from './allowed.source.response.js';

class RelyingBusinessAllowedSourceResponse extends AllowedSourceResponse {
  constructor() {
    super(IDVConstants.RELYING_BUSINESS);
  }
}

export default RelyingBusinessAllowedSourceResponse;
