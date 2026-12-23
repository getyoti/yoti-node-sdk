import Validation from '../../../yoti_common/validation.js';
import { PROFILE, TYPE_LIST } from '../../idv.constants.js';

const types = {
  PROFILE,
  TYPE_LIST,
};

class CaSourcesResponse {
  constructor(sources) {
    const currentClass = new.target;
    if (currentClass === CaSourcesResponse) {
      throw new Error('CaSourcesResponse can not be instantiated');
    }

    Validation.isString(sources.type, 'type');
    Validation.oneOf(sources.type, Object.keys(types), 'type');
    /** @private */
    this.type = sources.type;
  }

  /**
   *
   * @return {string}
   */
  getType() {
    return this.type;
  }
}

CaSourcesResponse.types = types;

export default CaSourcesResponse;
