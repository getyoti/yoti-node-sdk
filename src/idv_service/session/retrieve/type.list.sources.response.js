import Validation from '../../../yoti_common/validation.js';
import CaSourcesResponse from './ca.sources.response.js';

class TypeListSourcesResponse extends CaSourcesResponse {
  constructor(sources) {
    super(sources);

    Validation.isArrayOfStrings(sources.types, 'types');
    /** @private */
    this.types = sources.types;
  }

  /**
   *
   * @return {string[]}
   */
  getTypes() {
    return this.types;
  }
}

export default TypeListSourcesResponse;
