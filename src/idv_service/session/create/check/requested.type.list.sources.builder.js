import Validation from '../../../../yoti_common/validation.js';
import RequestedTypeListSources from './requested.type.list.sources.js';

/**
 * Builder to assist the creation of {@link RequestedTypeListSources}.
 *
 * @class RequestedTypeListSourcesBuilder
 */
class RequestedTypeListSourcesBuilder {
  /**
   * Sets types used for sources
   *
   * @param types {string[]}
   *
   * @returns {this}
   */
  withTypes(types) {
    Validation.isArrayOfStrings(types, 'types');
    this.types = types;
    return this;
  }

  build() {
    return new RequestedTypeListSources(this.types);
  }
}

export default RequestedTypeListSourcesBuilder;
