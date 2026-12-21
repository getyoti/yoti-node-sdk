import ShareSessionConfiguration from './share.session.configuration.js';

/**
 * @typedef {import('./policy/policy.js').default} Policy
 * @typedef {import('./share.session.notification.js').default} ShareSessionNotification
 * @typedef {import('./extension/extension.js').default} Extension
 */

/**
 * Builder for Share sessions.
 *
 * @class ShareSessionBuilder
 */
export default class ShareSessionBuilder {
  constructor() {
    /** @private */
    this.extensions = [];
  }

  /**
   * @param {Object} subject
   */
  withSubject(subject) {
    this.subject = subject;
    return this;
  }

  /**
   * @param {Policy} policy
   */
  withPolicy(policy) {
    this.policy = policy;
    return this;
  }

  /**
   * @param {string} redirectUri
   */
  withRedirectUri(redirectUri) {
    this.redirectUri = redirectUri;
    return this;
  }

  /**
   * @param {Extension} extension
   */
  withExtension(extension) {
    this.extensions.push(extension);
    return this;
  }

  /**
   * @param {ShareSessionNotification} notification
   */
  withNotification(notification) {
    this.notification = notification;
    return this;
  }

  /**
   * @returns {ShareSessionConfiguration}
   */
  build() {
    return new ShareSessionConfiguration(
      this.policy,
      this.extensions,
      this.subject,
      this.redirectUri,
      this.notification,
    );
  }
}
