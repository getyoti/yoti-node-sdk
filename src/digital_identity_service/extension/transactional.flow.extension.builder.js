import Validation from '../../yoti_common/validation.js';
import Extension from './extension.js';

const TRANSACTIONAL_FLOW = 'TRANSACTIONAL_FLOW';

/**
 * Builds a transactional flow Extension.
 *
 * @class TransactionalFlowExtensionBuilder
 */
export default class TransactionalFlowExtensionBuilder {
  /**
   * Allows you to provide a non-null object representing the content to be submitted
   * in the TRANSACTIONAL_FLOW extension.
   *
   * @param {Object} content
   */
  withContent(content) {
    Validation.notNull(content, 'content');
    Validation.instanceOf(content, Object, 'content');
    this.content = content;
    return this;
  }

  /**
   * @returns {Extension} Extension with TRANSACTIONAL_FLOW type
   */
  build() {
    return new Extension(TRANSACTIONAL_FLOW, this.content);
  }
}
