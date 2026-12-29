import Validation from '../../../../yoti_common/validation.js';
import IDVConstants from '../../../idv.constants.js';
import RequestedTextExtractionConfig from './requested.text.extraction.config.js';
import RequestedTextExtractionTask from './requested.text.extraction.task.js';

/**
 * Builder to assist creation of {@link RequestedTextExtractionTask}.
 *
 * @class RequestedTextExtractionTaskBuilder
 */
class RequestedTextExtractionTaskBuilder {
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
   * The TextExtractionTask will never fallback to a manual TextDataCheck
   *
   * @returns {this}
   */
  withManualCheckNever() {
    this.manualCheck = IDVConstants.NEVER;
    return this;
  }

  /**
   * @returns {this}
   */
  withChipDataDesired() {
    this.chipData = IDVConstants.DESIRED;
    return this;
  }

  /**
   * @returns {this}
   */
  withChipDataIgnore() {
    this.chipData = IDVConstants.IGNORE;
    return this;
  }

  /**
   * @param {boolean} createExpandedDocumentFields boolean
   * @returns {this}
   */
  withCreateExpandedDocumentFields(createExpandedDocumentFields) {
    this.createExpandedDocumentFields = createExpandedDocumentFields;
    return this;
  }

  /**
   * Builds a {@link RequestedTextExtractionTask} using the values supplied to the builder
   *
   * @returns {RequestedTextExtractionTask}
   */
  build() {
    Validation.notNullOrEmpty(this.manualCheck, 'manualCheck');

    const config = new RequestedTextExtractionConfig(
      this.manualCheck,
      this.chipData,
      this.createExpandedDocumentFields,
    );
    return new RequestedTextExtractionTask(config);
  }
}

export default RequestedTextExtractionTaskBuilder;
