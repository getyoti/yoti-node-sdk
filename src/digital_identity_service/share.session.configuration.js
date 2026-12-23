import Validation from '../yoti_common/validation.js';
import Extension from './extension/extension.js';
import Policy from './policy/policy.js';
import ShareSessionNotification from './share.session.notification.js';

/**
 * Defines the Share session.
 *
 * @class ShareSession
 */
export default class ShareSession {
  /**
   * @param {Policy} policy
   * @param {Extension[]} extensions
   * @param {Object} subject
   * @param {string} redirectUri
   * @param {ShareSessionNotification} notification
   */
  constructor(policy, extensions, subject, redirectUri, notification) {
    Validation.instanceOf(policy, Policy, 'policy');
    /** @private */
    this.policy = policy;

    Validation.isArrayOfType(extensions, Extension, 'extensions');
    /** @private */
    this.extensions = extensions;

    Validation.isString(redirectUri, 'redirectUri');
    /** @private */
    this.redirectUri = redirectUri;

    if (subject) {
      Validation.isPlainObject(subject, 'subject');
      /** @private */
      this.subject = subject;
    }

    if (notification) {
      Validation.instanceOf(
        notification,
        ShareSessionNotification,
        'notification',
      );
      /** @private */
      this.notification = notification;
    }
  }

  /**
   * @returns {string} The redirect uri.
   */
  getRedirectUri() {
    return this.redirectUri;
  }

  /**
   * @returns {Policy} The customisable Policy to use in the share.
   */
  getPolicy() {
    return this.policy;
  }

  /**
   * @returns {Extension[]} List of Extension to be activated for the application.
   */
  getExtensions() {
    return this.extensions;
  }

  /**
   * @returns {Object} The subject describing data.
   */
  getSubject() {
    return this.subject;
  }

  /**
   * @returns {Object} The notification configuration.
   */
  getNotification() {
    return this.notification;
  }

  /**
   * Returns serialized data for JSON.stringify()
   */
  toJSON() {
    return {
      notification: this.getNotification(),
      policy: this.getPolicy(),
      extensions: this.getExtensions(),
      subject: this.getSubject(),
      redirectUri: this.getRedirectUri(),
    };
  }
}
