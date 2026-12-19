/**
 * Receipt of a Digital Identity Share.
 *
 * @class GetShareReceiptResult
 */
export default class GetShareReceiptResult {
    /**
     * @param {import ('./receipts/receipt.response.js').default} receiptResponse
     *   Parsed ReceiptResponse.
     * @param {UserContent} userContent
     *   The user content, including profile and extra data
     * @param {ApplicationContent} applicationContent
     *  The application content, including profile and extra data
     */
    constructor(receiptResponse: import("./receipts/receipt.response.js").default, userContent?: UserContent, applicationContent?: ApplicationContent);
    /** @private */
    private sessionId;
    /** @private */
    private rememberMeId;
    /** @private */
    private parentRememberMeId;
    /** @private */
    private timestamp;
    /** @private */
    private error;
    /** @private */
    private errorReason;
    /** @private */
    private id;
    /** @private */
    private userContent;
    /** @private */
    private applicationContent;
    /**
     * Returns the ID of the Session that the receipt belongs to.
     *
     * @returns {string}
     */
    getSessionId(): string;
    /**
     * Return the Remember Me ID, which is a unique, stable identifier for
     * a user in the context of an application.
     *
     * You can use it to identify returning users. This value will be different
     * for the same user in different applications.
     *
     * @returns {string}
     */
    getRememberMeId(): string;
    /**
     * Return the Parent Remember Me ID, which is a unique, stable identifier for a
     * user in the context of an organisation.
     *
     * You can use it to identify returning users. This value is consistent for a
     * given user across different applications belonging to a single organisation.
     *
     * @returns {string}
     */
    getParentRememberMeId(): string;
    /**
     * Receipt ID identifying a completed activity.
     *
     * @returns {string}
     */
    getReceiptId(): string;
    /**
     * Time and date of the sharing activity
     *
     * @returns {Date}
     */
    getTimestamp(): Date;
    /**
     * The user profile with shared attributes and anchor information, returned
     * by Yoti if the request was successful.
     *
     * @returns {import('./receipts/user.profile.js').default}
     */
    getProfile(): import("./receipts/user.profile.js").default;
    /**
     * Extra data associated with the user content
     *
     * @typedef {import('./receipts/extra.data.js').default} ExtraData
     * @returns {ExtraData}
     */
    getExtraData(): import("./receipts/extra.data.js").default;
    /**
     * The user content (profile + extraData)
     *
     * @returns {UserContent}
     */
    getUserContent(): UserContent;
    /**
     * The application content (profile + extraData)
     *
     * @returns {ApplicationContent}
     */
    getApplicationContent(): ApplicationContent;
    /**
     * Error code of receipt
     *
     * @returns {string}
     */
    getError(): string;
    getErrorReason(): {
        /**
         * The error reason of the receipt
         */
        requirementsNotMetDetails?: import("./receipts/receipt.response.js").RequirementsNotMetDetail[];
    };
}
import UserContent from './receipts/user.content.js';
import ApplicationContent from './receipts/application.content.js';
