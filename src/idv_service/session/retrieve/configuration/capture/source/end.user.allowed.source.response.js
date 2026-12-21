import IDVConstants from '../../../../../idv.constants.js';
import AllowedSourceResponse from './allowed.source.response.js';

class EndUserAllowedSourceResponse extends AllowedSourceResponse {
  constructor() {
    super(IDVConstants.END_USER);
  }
}

export default EndUserAllowedSourceResponse;
