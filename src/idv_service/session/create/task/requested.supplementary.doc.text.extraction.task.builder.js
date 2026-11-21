import Validation from '../../../../yoti_common/validation.js';
import IDVConstants from '../../../idv.constants.js';
import RequestedSupplementaryDocTextExtractionConfig from './requested.supplementary.doc.text.extraction.config.js';
import RequestedSupplementaryDocTextExtractionTask from './requested.supplementary.doc.text.extraction.task.js';

/**
 * Builder to assist creation of {@link RequestedSupplementaryDocTextExtractionTask}.
 *
 * @class RequestedSupplementaryDocTextExtractionTaskBuilder
 */
class RequestedSupplementaryDocTextExtractionTaskBuilder {
  /**
   * Requires that the Task is always followed by a manual TextDataCheck
   *
   * @returns {this}
   */
  withManualCheckAlways() {
    this.manualCheck = IDVConstants.ALWAYS;
    return this;
  }

  /**
   * Requires that only failed Tasks are followed by a manual TextDataCheck
   *
   * @returns {this}
   */
  withManualCheckFallback() {
    this.manualCheck = IDVConstants.FALLBACK;
    return this;
  }

  /**
   * The SupplementaryTextExtractionTask will never fallback to a manual TextDataCheck
   *
   * @returns {this}
   */
  withManualCheckNever() {
    this.manualCheck = IDVConstants.NEVER;
    return this;
  }

  /**
   * Builds a {@link RequestedSupplementaryDocTextExtractionTask} using the values
   * supplied to the builder
   *
   * @returns {RequestedSupplementaryDocTextExtractionTask}
   */
  build() {
    Validation.notNullOrEmpty(this.manualCheck, 'manualCheck');

    const config = new RequestedSupplementaryDocTextExtractionConfig(
      this.manualCheck,
    );
    return new RequestedSupplementaryDocTextExtractionTask(config);
  }
}

export default RequestedSupplementaryDocTextExtractionTaskBuilder;
