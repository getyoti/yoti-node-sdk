export default DigitalIdentityClient;
declare class DigitalIdentityClient {
    /**
     * @param {string} sdkId
     * @param {string|Buffer} pem
     * @param {{apiUrl?: string}} options
     */
    constructor(sdkId: string, pem: string | Buffer, { apiUrl }?: {
        apiUrl?: string;
    });
    /** @private */
    private digitalIdentityService;
    /**
     * @typedef {import('../digital_identity_service/share.session.configuration.js').default} ShareSessionConfig
     *
     * @param {ShareSessionConfig} shareSessionConfig
     *
     * @typedef {import('../digital_identity_service/create.share.session.result.js').default} CreateShareSessionResult
     *
     * @returns {Promise<CreateShareSessionResult>}
     */
    createShareSession(shareSessionConfig: import("../digital_identity_service/share.session.configuration.js").default): Promise<import("../digital_identity_service/create.share.session.result.js").default>;
    /**
     * @param {string} sessionId
     *
     * @typedef {import('../digital_identity_service/get.share.session.result.js').default} GetShareSessionResult
     *
     * @returns {Promise<GetShareSessionResult>}
     */
    getShareSession(sessionId: string): Promise<import("../digital_identity_service/get.share.session.result.js").default>;
    /**
     * @param {string} sessionId
     *
     * @typedef {import('../digital_identity_service/create.share.qr.code.result.js').default} CreateShareQrCodeResult
     *
     * @returns {Promise<CreateShareQrCodeResult>}
     */
    createShareQrCode(sessionId: string): Promise<import("../digital_identity_service/create.share.qr.code.result.js").default>;
    /**
     * @param {string} qrCodeId
     *
     * @typedef {import('../digital_identity_service/get.share.qr.code.result.js').default} GetShareQrCodeResult
     *
     * @returns {Promise<GetShareQrCodeResult>}
     */
    getShareQrCode(qrCodeId: string): Promise<import("../digital_identity_service/get.share.qr.code.result.js").default>;
    /**
     * @param {string} receiptId
     *
     * @typedef {import('../digital_identity_service/get.share.receipt.result.js').default} GetShareReceiptResult
     *
     * @returns {Promise<GetShareReceiptResult>}
     */
    getShareReceipt(receiptId: string): Promise<import("../digital_identity_service/get.share.receipt.result.js").default>;
}
