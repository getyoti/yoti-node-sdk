import RequestedIdDocumentComparisonCheck from './requested.id.document.comparison.check.js';
import RequestedIdDocumentComparisonConfig from './requested.id.document.comparison.config.js';

/**
 * Builder to assist the creation of {@link RequestedIdDocumentComparisonCheck}.
 *
 * @class RequestedIdDocumentComparisonCheckBuilder
 */
class RequestedIdDocumentComparisonCheckBuilder {
  // biome-ignore lint/style/useThisInClassMethods: acceptable
  build() {
    return new RequestedIdDocumentComparisonCheck(
      new RequestedIdDocumentComparisonConfig(),
    );
  }
}

export default RequestedIdDocumentComparisonCheckBuilder;
