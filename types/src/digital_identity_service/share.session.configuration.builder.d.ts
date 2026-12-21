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
    /** @private */
    private extensions;
    /**
     * @param {Object} subject
     */
    withSubject(subject: any): this;
    subject: any;
    /**
     * @param {Policy} policy
     */
    withPolicy(policy: Policy): this;
    policy: import("./policy/policy.js").default;
    /**
     * @param {string} redirectUri
     */
    withRedirectUri(redirectUri: string): this;
    redirectUri: string;
    /**
     * @param {Extension} extension
     */
    withExtension(extension: Extension): this;
    /**
     * @param {ShareSessionNotification} notification
     */
    withNotification(notification: ShareSessionNotification): this;
    notification: import("./share.session.notification.js").default;
    /**
     * @returns {ShareSessionConfiguration}
     */
    build(): ShareSessionConfiguration;
}
export type Policy = import("./policy/policy.js").default;
export type ShareSessionNotification = import("./share.session.notification.js").default;
export type Extension = import("./extension/extension.js").default;
import ShareSessionConfiguration from './share.session.configuration.js';
