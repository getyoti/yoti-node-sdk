import * as config from '../../config/index.js';
import Payload from '../request/payload.js';
import RequestBuilder from '../request/request.builder.js';
import Validation from '../yoti_common/validation.js';
import CreateShareQrCodeResult from './create.share.qr.code.result.js';
import CreateShareSessionResult from './create.share.session.result.js';
import DigitalIdentityServiceError from './digital.identity.service.error.js';
import ExtensionBuilder from './extension/extension.builder.js';
import LocationConstraintExtensionBuilder from './extension/location.constraint.extension.builder.js';
import ThirdPartyAttributeExtensionBuilder from './extension/third.party.attribute.extension.builder.js';
import TransactionalFlowExtensionBuilder from './extension/transactional.flow.extension.builder.js';
import GetShareQrCodeResult from './get.share.qr.code.result.js';
import GetShareReceiptResult from './get.share.receipt.result.js';
import GetShareSessionResult from './get.share.session.result.js';
import ConstraintsBuilder from './policy/constraints.builder.js';
import PolicyBuilder from './policy/policy.builder.js';
import SourceConstraintBuilder from './policy/source.constraint.builder.js';
import WantedAnchorBuilder from './policy/wanted.anchor.builder.js';
import WantedAttributeBuilder from './policy/wanted.attribute.builder.js';
import {
  buildApplicationContentFromEncryptedContent,
  buildUserContentFromEncryptedContent,
} from './receipts/content.factory.js';
import { unwrapReceiptKey } from './receipts/decryption.utils.js';
import ReceiptItemKeyResponse from './receipts/receipt.item.key.response.js';
import ReceiptResponse from './receipts/receipt.response.js';
import ShareSessionConfigurationBuilder from './share.session.configuration.builder.js';
import ShareSessionConfiguration from './share.session.configuration.js';
import ShareSessionNotificationBuilder from './share.session.notification.builder.js';

const DEFAULT_API_URL = config.yoti.digitalIdentityApi;

export const Builders = {
  LocationConstraintExtensionBuilder,
  TransactionalFlowExtensionBuilder,
  ThirdPartyAttributeExtensionBuilder,
  ExtensionBuilder,
  WantedAnchorBuilder,
  SourceConstraintBuilder,
  ConstraintsBuilder,
  WantedAttributeBuilder,
  PolicyBuilder,
  ShareSessionConfigurationBuilder,
  ShareSessionNotificationBuilder,
};

/**
 * Defines the Digital Identity Service.
 *
 * @class DigitalIdentityService
 */
class DigitalIdentityService {
  constructor(sdkId, pem, { apiUrl = DEFAULT_API_URL } = {}) {
    Validation.isString(sdkId, 'sdkId');
    Validation.notNullOrEmpty(pem, 'pem');

    /** @private */
    this.sdkId = sdkId;
    /** @private */
    this.pem = pem;
    /** @private */
    this.apiUrl = apiUrl;
  }

  /**
   * @param {ShareSessionConfiguration} shareSessionConfig
   *
   * @returns {Promise<CreateShareSessionResult>}
   */
  async createShareSession(shareSessionConfig) {
    Validation.instanceOf(
      shareSessionConfig,
      ShareSessionConfiguration,
      'shareSessionConfig',
    );

    const payload = new Payload(shareSessionConfig);

    const requestBuilder = new RequestBuilder()
      .withBaseUrl(this.apiUrl)
      .withHeader('X-Yoti-Auth-Id', this.sdkId)
      .withPemString(this.pem.toString())
      .withEndpoint('/v2/sessions')
      .withMethod('POST')
      .withPayload(payload);

    const request = requestBuilder.build();

    let response;

    try {
      response = await request.execute();
    } catch (error) {
      console.log(`Error retrieving requested data: ${error}`);
      throw new DigitalIdentityServiceError(error);
    }

    try {
      const parsedResponse = response.getParsedResponse();

      return new CreateShareSessionResult(parsedResponse);
    } catch (err) {
      console.log(`Error getting response data: ${err}`);

      throw err;
    }
  }

  /**
   * @param {string} sessionId
   *
   * @returns {Promise<GetShareSessionResult>}
   */
  async getShareSession(sessionId) {
    Validation.isString(sessionId, 'sessionId');

    const requestBuilder = new RequestBuilder()
      .withBaseUrl(this.apiUrl)
      .withHeader('X-Yoti-Auth-Id', this.sdkId)
      .withPemString(this.pem.toString())
      .withEndpoint(`/v2/sessions/${sessionId}`)
      .withMethod('GET');

    const request = requestBuilder.build();

    let response;

    try {
      response = await request.execute();
    } catch (error) {
      console.log(`Error retrieving requested data: ${error}`);

      throw new DigitalIdentityServiceError(error);
    }

    try {
      const parsedResponse = response.getParsedResponse();

      return new GetShareSessionResult(parsedResponse);
    } catch (err) {
      console.log(`Error getting response data: ${err}`);

      throw err;
    }
  }

  /**
   *
   * @param {string} sessionId
   * @returns {Promise<CreateShareQrCodeResult>}
   */
  async createShareQrCode(sessionId) {
    Validation.isString(sessionId, 'sessionId');

    const payload = new Payload({});

    const requestBuilder = new RequestBuilder()
      .withBaseUrl(this.apiUrl)
      .withHeader('X-Yoti-Auth-Id', this.sdkId)
      .withPemString(this.pem.toString())
      .withEndpoint(`/v2/sessions/${sessionId}/qr-codes`)
      .withMethod('POST')
      .withPayload(payload);

    const request = requestBuilder.build();

    let response;

    try {
      response = await request.execute();
    } catch (error) {
      console.log(`Error retrieving requested data: ${error}`);
      throw new DigitalIdentityServiceError(error);
    }

    try {
      const parsedResponse = response.getParsedResponse();

      return new CreateShareQrCodeResult(parsedResponse);
    } catch (err) {
      console.log(`Error getting response data: ${err}`);

      throw err;
    }
  }

  /**
   *
   * @param {string} qrCodeId
   * @returns {Promise<GetShareQrCodeResult>}
   */
  async getShareQrCode(qrCodeId) {
    Validation.isString(qrCodeId, 'qrCodeId');

    const requestBuilder = new RequestBuilder()
      .withBaseUrl(this.apiUrl)
      .withHeader('X-Yoti-Auth-Id', this.sdkId)
      .withPemString(this.pem.toString())
      .withEndpoint(`/v2/qr-codes/${qrCodeId}`)
      .withMethod('GET');

    const request = requestBuilder.build();

    let response;

    try {
      response = await request.execute();
    } catch (error) {
      console.log(`Error retrieving requested data: ${error}`);
      throw new DigitalIdentityServiceError(error);
    }

    try {
      const parsedResponse = response.getParsedResponse();

      return new GetShareQrCodeResult(parsedResponse);
    } catch (err) {
      console.log(`Error getting response data: ${err}`);

      throw err;
    }
  }

  /**
   *
   * @param {string} receiptId
   * @returns {Promise<ReceiptResponse>}
   */
  async fetchReceipt(receiptId) {
    const receiptIdUrl = Buffer.from(receiptId, 'base64').toString('base64url');

    const request = new RequestBuilder()
      .withBaseUrl(this.apiUrl)
      .withHeader('X-Yoti-Auth-Id', this.sdkId)
      .withPemString(this.pem.toString())
      .withEndpoint(`/v2/receipts/${receiptIdUrl}`)
      .withMethod('GET')
      .build();

    try {
      const response = await request.execute();
      const parsedResponse = response.getParsedResponse();

      return new ReceiptResponse(parsedResponse);
    } catch (error) {
      throw new DigitalIdentityServiceError(error);
    }
  }

  /**
   *
   * @param {string} receiptItemKeyId
   * @returns {Promise<ReceiptItemKeyResponse>}
   */
  async fetchReceiptItemKey(receiptItemKeyId) {
    const request = new RequestBuilder()
      .withBaseUrl(this.apiUrl)
      .withHeader('X-Yoti-Auth-Id', this.sdkId)
      .withPemString(this.pem.toString())
      .withEndpoint(`/v2/wrapped-item-keys/${receiptItemKeyId}`)
      .withMethod('GET')
      .build();

    try {
      const response = await request.execute();
      const parsedResponse = response.getParsedResponse();

      return new ReceiptItemKeyResponse(parsedResponse);
    } catch (error) {
      throw new DigitalIdentityServiceError(error);
    }
  }

  /**
   *
   * @param {string} receiptId
   * @returns {Promise<GetShareReceiptResult>}
   */
  async getShareReceipt(receiptId) {
    const receiptResponse = await this.fetchReceipt(receiptId);

    const itemKeyId = receiptResponse.getWrappedItemKeyId();

    if (!itemKeyId) {
      return new GetShareReceiptResult(receiptResponse);
    }

    const encryptedItemKeyResponse = await this.fetchReceiptItemKey(itemKeyId);

    const receiptContentKey = unwrapReceiptKey(
      receiptResponse.getWrappedKey(),
      encryptedItemKeyResponse.getValue(),
      encryptedItemKeyResponse.getIv(),
      this.pem,
    );
    const applicationContent = buildApplicationContentFromEncryptedContent(
      receiptResponse.getContent(),
      receiptContentKey,
    );

    const userContent = buildUserContentFromEncryptedContent(
      receiptResponse.getOtherPartyContent(),
      receiptContentKey,
    );

    return new GetShareReceiptResult(
      receiptResponse,
      userContent,
      applicationContent,
    );
  }
}

export default DigitalIdentityService;
