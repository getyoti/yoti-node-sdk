export default DigitalIdentityService;
/**
 * Defines the Digital Identity Service.
 *
 * @class DigitalIdentityService
 */
declare class DigitalIdentityService {
    constructor(sdkId: any, pem: any, { apiUrl }?: {
        apiUrl?: string;
    });
    /** @private */
    private sdkId;
    /** @private */
    private pem;
    /** @private */
    private apiUrl;
    /**
     * @param {ShareSessionConfiguration} shareSessionConfig
     *
     * @returns {Promise<CreateShareSessionResult>}
     */
    createShareSession(shareSessionConfig: ShareSessionConfiguration): Promise<CreateShareSessionResult>;
    /**
     * @param {string} sessionId
     *
     * @returns {Promise<GetShareSessionResult>}
     */
    getShareSession(sessionId: string): Promise<GetShareSessionResult>;
    /**
     *
     * @param {string} sessionId
     * @returns {Promise<CreateShareQrCodeResult>}
     */
    createShareQrCode(sessionId: string): Promise<CreateShareQrCodeResult>;
    /**
     *
     * @param {string} qrCodeId
     * @returns {Promise<GetShareQrCodeResult>}
     */
    getShareQrCode(qrCodeId: string): Promise<GetShareQrCodeResult>;
    /**
     *
     * @param {string} receiptId
     * @returns {Promise<ReceiptResponse>}
     */
    fetchReceipt(receiptId: string): Promise<ReceiptResponse>;
    /**
     *
     * @param {string} receiptItemKeyId
     * @returns {Promise<ReceiptItemKeyResponse>}
     */
    fetchReceiptItemKey(receiptItemKeyId: string): Promise<ReceiptItemKeyResponse>;
    /**
     *
     * @param {string} receiptId
     * @returns {Promise<GetShareReceiptResult>}
     */
    getShareReceipt(receiptId: string): Promise<GetShareReceiptResult>;
}
import ShareSessionConfiguration from './share.session.configuration.js';
import CreateShareSessionResult from './create.share.session.result.js';
import GetShareSessionResult from './get.share.session.result.js';
import CreateShareQrCodeResult from './create.share.qr.code.result.js';
import GetShareQrCodeResult from './get.share.qr.code.result.js';
import ReceiptResponse from './receipts/receipt.response.js';
import ReceiptItemKeyResponse from './receipts/receipt.item.key.response.js';
import GetShareReceiptResult from './get.share.receipt.result.js';
