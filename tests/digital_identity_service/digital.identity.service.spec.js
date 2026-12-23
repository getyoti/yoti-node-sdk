import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import nock from 'nock';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import DigitalIdentityServiceError from '../../src/digital_identity_service/digital.identity.service.error.js';
import DigitalIdentityService from '../../src/digital_identity_service/digital.identity.service.js';
import { DigitalIdentityBuilders } from '../../src/digital_identity_service/index.js';
import ApplicationContent from '../../src/digital_identity_service/receipts/application.content.js';
import * as ContentFactory from '../../src/digital_identity_service/receipts/content.factory.js';
import * as DecryptionUtils from '../../src/digital_identity_service/receipts/decryption.utils.js';
import UserContent from '../../src/digital_identity_service/receipts/user.content.js';

vi.mock('../../src/digital_identity_service/receipts/decryption.utils');
vi.mock('../../src/digital_identity_service/receipts/content.factory');

const privateKeyFile = fs.readFileSync(
  './tests/sample-data/keys/node-sdk-test.pem',
  'utf8',
);

const APP_ID = randomUUID();

describe('DigitalIdentityService', () => {
  const apiUrlDomain = 'https://some.api.com';
  const apiUrlPath = '/share';
  const apiUrl = apiUrlDomain + apiUrlPath;

  let digitalIdentityService;

  beforeAll(() => {
    digitalIdentityService = new DigitalIdentityService(
      APP_ID,
      privateKeyFile,
      {
        apiUrl,
      },
    );
  });

  describe('#fetchReceipt', () => {
    describe('when a valid response is returned', () => {
      it('should get the correct response', async () => {
        const receiptId = 'test_receipt_id';
        nock(apiUrl)
          .get(/\/v2\/receipts/)
          .reply(200, {
            id: 'test_receipt_id',
            sessionId: 'test_receipt_session_id',
            timestamp: '2003-11-04T12:51:07Z',
          });

        const receipt = await digitalIdentityService.fetchReceipt(receiptId);

        expect(receipt.getId()).toEqual('test_receipt_id');
        expect(receipt.getSessionId()).toEqual('test_receipt_session_id');
        expect(receipt.getTimestamp().toUTCString()).toEqual(
          'Tue, 04 Nov 2003 12:51:07 GMT',
        );
      });
    });

    describe('when an invalid response is returned', () => {
      [
        {
          error: 'Receipt ID must be a string',
          json: '{"id":0}',
          status: 200,
        },
        {
          error: 'Session ID must be a string',
          json: '{"id": "test_receipt_id", "sessionId":0}',
          status: 200,
        },
        {
          error: 'timestamp must be a string',
          json: '{"id": "test_receipt_id", "sessionId":"test_session_id", "timestamp": 0}',
          status: 200,
        },
        {
          error: 'Bad Request',
          json: '',
          status: 400,
        },
        {
          error: 'Internal Server Error',
          json: '',
          status: 500,
        },
      ].forEach((invalidResponse) => {
        it('promise should reject', async () => {
          const receiptId = 'test_receipt_id';
          nock(apiUrl)
            .get(/\/v2\/receipts/)
            .reply(invalidResponse.status, invalidResponse.json);

          try {
            await digitalIdentityService.fetchReceipt(receiptId);
          } catch (err) {
            expect(err).toBeInstanceOf(DigitalIdentityServiceError);
            expect(err.message).toBe(invalidResponse.error);
          }
        });
      });
    });
  });

  describe('#fetchReceiptItemKey', () => {
    describe('when a valid response is returned', () => {
      it('should get the correct response', async () => {
        const receiptItemKeyId = 'test_receipt_item_key_id';
        nock(apiUrl)
          .get(/\/v2\/wrapped-item-keys/)
          .reply(200, {
            id: 'test_receipt_item_key_id',
            iv: 'test_receipt_item_key_iv',
            value: 'test_receipt_item_key_value',
          });

        const receipt =
          await digitalIdentityService.fetchReceiptItemKey(receiptItemKeyId);

        expect(receipt.getId()).toEqual('test_receipt_item_key_id');
        expect(receipt.getIv()).toEqual('test_receipt_item_key_iv');
        expect(receipt.getValue()).toEqual('test_receipt_item_key_value');
      });
    });

    describe('when an invalid response is returned', () => {
      [
        {
          error: 'Receipt wrapped item key ID must be a string',
          json: '{"id":0}',
          status: 200,
        },
        {
          error: 'Receipt wrapped item key iv must be a string',
          json: '{"id": "h", "iv": 0}',
          status: 200,
        },
        {
          error: 'Receipt wrapped item key value must be a string',
          json: '{"id": "h", "iv": "h", "value": 0}',
          status: 200,
        },
        {
          error: 'Bad Request',
          json: '',
          status: 400,
        },
        {
          error: 'Internal Server Error',
          json: '',
          status: 500,
        },
      ].forEach((invalidResponse) => {
        it('promise should reject', async () => {
          const receiptItemKeyId = 'test_receipt_item_key_id';
          nock(apiUrl)
            .get(/\/v2\/wrapped-item-keys/)
            .reply(invalidResponse.status, invalidResponse.json);

          try {
            await digitalIdentityService.fetchReceiptItemKey(receiptItemKeyId);
          } catch (err) {
            expect(err).toBeInstanceOf(DigitalIdentityServiceError);
            expect(err.message).toBe(invalidResponse.error);
          }
        });
      });
    });
  });

  describe('#getShareReceipt', () => {
    it('it should get a Receipt', async () => {
      const mockReceiptContent = {
        profile: 'some-content-profile',
        extraData: 'some-content-extra-data',
      };
      const mockReceiptOtherPartyContent = {
        profile: 'some-other-party-content-profile',
        extraData: 'some-other-party-content-extra-data',
      };
      nock(apiUrl)
        .get(/\/v2\/receipts/)
        .reply(200, {
          id: 'test_receipt_id',
          sessionId: 'test_receipt_session_id',
          timestamp: '2003-11-04T12:51:07Z',
          wrappedItemKeyId: 'some_wrapped_item_key',
          content: mockReceiptContent,
          otherPartyContent: mockReceiptOtherPartyContent,
        });

      nock(apiUrl)
        .get(/\/v2\/wrapped-item-keys\/some_wrapped_item_key/)
        .reply(200, {
          id: 'some_wrapped_item_key',
          iv: 'some_iv',
          value: 'some_key',
        });

      const mockReceiptKey = 'some-receipt-key';
      DecryptionUtils.unwrapReceiptKey.mockReturnValue(mockReceiptKey);

      const userContent = new UserContent();
      const applicationContent = new ApplicationContent();
      ContentFactory.buildUserContentFromEncryptedContent.mockReturnValue(
        userContent,
      );
      ContentFactory.buildApplicationContentFromEncryptedContent.mockReturnValue(
        applicationContent,
      );

      const receipt =
        await digitalIdentityService.getShareReceipt('test_receipt_id');

      expect(
        ContentFactory.buildUserContentFromEncryptedContent,
      ).toHaveBeenCalledTimes(1);
      expect(
        ContentFactory.buildUserContentFromEncryptedContent,
      ).toHaveBeenCalledWith(mockReceiptOtherPartyContent, mockReceiptKey);

      expect(
        ContentFactory.buildApplicationContentFromEncryptedContent,
      ).toHaveBeenCalledTimes(1);
      expect(
        ContentFactory.buildApplicationContentFromEncryptedContent,
      ).toHaveBeenCalledWith(mockReceiptContent, mockReceiptKey);

      expect(receipt.getReceiptId()).toEqual('test_receipt_id');
      expect(receipt.getSessionId()).toEqual('test_receipt_session_id');
      expect(receipt.getUserContent()).toEqual(userContent);
      expect(receipt.getApplicationContent()).toEqual(applicationContent);
    });
  });

  describe('#createShareSession', () => {
    const setupResponse = (responseBody, responseStatusCode = 200) => {
      nock(apiUrlDomain)
        .post(/\/v2\/sessions[^/]/)
        .reply(responseStatusCode, responseBody);
    };

    describe('when a valid response is returned', () => {
      beforeEach(() => {
        const content = {
          id: '1',
          status: 'a',
          expiry: '2000-02-03',
        };
        setupResponse(content);
      });

      it('should get the correct response', async () => {
        const policy = new DigitalIdentityBuilders.PolicyBuilder()
          .withFullName()
          .withWantedRememberMe(false)
          .build();

        const shareSessionConfig =
          new DigitalIdentityBuilders.ShareSessionConfigurationBuilder()
            .withRedirectUri('/test-callback-url')
            .withPolicy(policy)
            .build();

        const result =
          await digitalIdentityService.createShareSession(shareSessionConfig);
        expect(result.getId()).toBe('1');
        expect(result.getStatus()).toBe('a');
        expect(result.getExpiry().toString()).toBe(
          new Date('2000-02-03').toString(),
        );
      });
    });

    describe('when a ShareSessionConfig is not provided', () => {
      it('should throw error', async () => {
        try {
          await digitalIdentityService.createShareSession(
            'invalid share session',
          );
        } catch (error) {
          expect(error).toEqual(
            new TypeError(
              'shareSessionConfig must be instance of ShareSession',
            ),
          );
        }
      });
    });

    describe('when an invalid response is returned', () => {
      [
        {
          error: 'Status must be a string',
          json: '{"id":"1"}',
          status: 200,
        },
        {
          error: 'Session ID must be a string',
          json: '{"status":"a"}',
          status: 200,
        },
      ].forEach((invalidResponse) => {
        it('promise should reject', async () => {
          setupResponse(invalidResponse.json, invalidResponse.status);

          const shareSessionConfig =
            new DigitalIdentityBuilders.ShareSessionConfigurationBuilder()
              .withRedirectUri('/test-callback-url')
              .withPolicy(new DigitalIdentityBuilders.PolicyBuilder().build())
              .build();

          await expect(
            digitalIdentityService.createShareSession(shareSessionConfig),
          ).rejects.toThrow(invalidResponse.error);
        });
      });
    });

    describe('when an error response is received', () => {
      [
        {
          error: 'Bad Request',
          json: {
            error: 'INVALID_PAYLOAD',
            message: 'This is not quite right',
          },
          status: 400,
        },
        {
          error: 'Forbidden',
          json: { error: 'INVALID_ORG_STATUS', message: 'Org is not quite ok' },
          status: 403,
        },
        {
          error: 'Internal Server Error',
          json: '',
          status: 500,
        },
      ].forEach((invalidResponse) => {
        it('promise should reject', async () => {
          setupResponse(invalidResponse.json, invalidResponse.status);

          const shareSessionConfig =
            new DigitalIdentityBuilders.ShareSessionConfigurationBuilder()
              .withRedirectUri('/test-callback-url')
              .withPolicy(new DigitalIdentityBuilders.PolicyBuilder().build())
              .build();

          try {
            await digitalIdentityService.createShareSession(shareSessionConfig);
            expect.fail('should have failed but has not');
          } catch (err) {
            expect(err.message).toBe(invalidResponse.error);
            expect(err.status).toBe(invalidResponse.status);
            if (invalidResponse.json) {
              expect(err.code).toBe(invalidResponse.json.error);
              expect(err.reason).toBe(invalidResponse.json.message);
            }
          }
        });
      });
    });
  });

  describe('#getShareSession', () => {
    const SESSION_ID = '123';

    const setupResponse = (responseBody, responseStatusCode = 200) => {
      nock(apiUrlDomain)
        .get(new RegExp(`/v2/sessions/${SESSION_ID}`))
        .reply(responseStatusCode, responseBody);
    };

    describe('when a valid response is returned', () => {
      beforeEach(() => {
        const content = {
          id: SESSION_ID,
          status: '',
          created: '2023-02-01',
          updated: '2023-02-01',
          expiry: '2023-02-03',
          qrCode: {
            id: '1',
          },
          receipt: {
            id: '2',
          },
        };
        setupResponse(content);
      });

      it('should get the correct response', async () => {
        const result = await digitalIdentityService.getShareSession(SESSION_ID);
        expect(result.getId()).toBe('123');
        expect(result.getStatus()).toBe('');
        expect(result.getExpiry().toString()).toBe(
          new Date('2023-02-03').toString(),
        );
        expect(result.getUpdated().toString()).toBe(
          new Date('2023-02-01').toString(),
        );
        expect(result.getCreated().toString()).toBe(
          new Date('2023-02-01').toString(),
        );
        expect(result.getScannedQrCodeId()).toEqual('1');
        expect(result.getReceiptId()).toEqual('2');
      });
    });

    describe('when a sessionId is not provided', () => {
      it('should throw error', async () => {
        try {
          await digitalIdentityService.getShareSession([]);
        } catch (error) {
          expect(error).toEqual(new TypeError('sessionId must be a string'));
        }
      });
    });

    describe('when an invalid response is returned', () => {
      [
        {
          error: 'Status must be a string',
          json: '{"id":"1"}',
          status: 200,
        },
        {
          error: 'Session ID must be a string',
          json: '{"status":"a"}',
          status: 200,
        },
        {
          error: 'Created must be a date like string',
          json: '{"status":"a", "id":"1", "created": []}',
          status: 200,
        },
        {
          error: 'Bad Request',
          json: '',
          status: 400,
        },
        {
          error: 'Internal Server Error',
          json: '',
          status: 500,
        },
      ].forEach((invalidResponse) => {
        it('promise should reject', async () => {
          setupResponse(invalidResponse.json, invalidResponse.status);

          await expect(
            digitalIdentityService.getShareSession(SESSION_ID),
          ).rejects.toThrow(invalidResponse.error);
        });
      });
    });

    describe('when an error response is received', () => {
      [
        {
          error: 'Bad Request',
          json: {
            error: 'INVALID_PAYLOAD',
            message: 'This is not quite right',
          },
          status: 400,
        },
        {
          error: 'Forbidden',
          json: { error: 'INVALID_ORG_STATUS', message: 'Org is not quite ok' },
          status: 403,
        },
        {
          error: 'Internal Server Error',
          json: '',
          status: 500,
        },
      ].forEach((invalidResponse) => {
        it('promise should reject', async () => {
          setupResponse(invalidResponse.json, invalidResponse.status);

          try {
            await digitalIdentityService.getShareSession(SESSION_ID);
            expect.fail('should have failed but has not');
          } catch (err) {
            expect(err.message).toBe(invalidResponse.error);
            expect(err.status).toBe(invalidResponse.status);
            if (invalidResponse.json) {
              expect(err.code).toBe(invalidResponse.json.error);
              expect(err.reason).toBe(invalidResponse.json.message);
            }
          }
        });
      });
    });
  });

  describe('#createShareQrCode', () => {
    const sessionId = 'session-6d9a999d-30bc-4733-b68c-518133531d1c';

    const setupResponse = (responseBody, responseStatusCode = 200) => {
      nock(apiUrlDomain)
        .post(new RegExp(`/v2/sessions/${sessionId}/qr-codes`))
        .reply(responseStatusCode, responseBody);
    };

    describe('when a valid response is returned', () => {
      beforeEach(() => {
        const content = {
          id: 'qr-code-id',
          uri: 'https://test.com',
        };
        setupResponse(content);
      });

      it('should get the correct response', async () => {
        const result =
          await digitalIdentityService.createShareQrCode(sessionId);
        expect(result.getId()).toBe('qr-code-id');
        expect(result.getUri()).toBe('https://test.com');
      });
    });

    describe('when a session id is not provided', () => {
      it('should throw error', async () => {
        try {
          await digitalIdentityService.createShareQrCode();
        } catch (error) {
          expect(error).toEqual(new TypeError('sessionId must be a string'));
        }
      });
    });

    describe('when an invalid response is returned', () => {
      [
        {
          error: 'QR code ID must be a string',
          json: '{"status":"a"}',
          status: 200,
        },
      ].forEach((invalidResponse) => {
        beforeEach(() => {
          setupResponse(invalidResponse.json, invalidResponse.status);
        });

        it('promise should reject', async () => {
          await expect(
            digitalIdentityService.createShareQrCode(sessionId),
          ).rejects.toThrow(invalidResponse.error);
        });
      });
    });

    describe('when an error response is received', () => {
      [
        {
          error: 'Bad Request',
          json: {
            error: 'INVALID_PAYLOAD',
            message: 'This is not quite right',
          },
          status: 400,
        },
        {
          error: 'Forbidden',
          json: { error: 'INVALID_ORG_STATUS', message: 'Org is not quite ok' },
          status: 403,
        },
        {
          error: 'Internal Server Error',
          json: '',
          status: 500,
        },
      ].forEach((invalidResponse) => {
        it('promise should reject', async () => {
          setupResponse(invalidResponse.json, invalidResponse.status);

          try {
            await digitalIdentityService.createShareQrCode(sessionId);
            expect.fail('should have failed but has not');
          } catch (err) {
            expect(err.message).toBe(invalidResponse.error);
            expect(err.status).toBe(invalidResponse.status);
            if (invalidResponse.json) {
              expect(err.code).toBe(invalidResponse.json.error);
              expect(err.reason).toBe(invalidResponse.json.message);
            }
          }
        });
      });
    });
  });

  describe('#getShareQrCode', () => {
    const qrCodeId = 'qr-code-id';

    const setupResponse = (responseBody, responseStatusCode = 200) => {
      nock(apiUrlDomain)
        .get(new RegExp(`/v2/qr-codes/${qrCodeId}`))
        .reply(responseStatusCode, responseBody);
    };

    describe('when a valid response is returned', () => {
      beforeEach(() => {
        const content = {
          id: 'qr-code-id',
          expiry: '2023-02-16T11:30:20.432Z',
          session: {
            id: 'session-id',
            status: 'CREATED',
            expiry: '2023-02-16T11:30:20.432Z',
          },
          redirectUri: 'https://test.com',
        };
        setupResponse(content);
      });

      it('should get the correct response', async () => {
        const result = await digitalIdentityService.getShareQrCode(qrCodeId);
        expect(result.getId()).toBe('qr-code-id');
        expect(result.getExpiry()).toStrictEqual(
          new Date('2023-02-16T11:30:20.432Z'),
        );
        expect(result.getSessionId()).toBe('session-id');
        expect(result.getRedirectUri()).toBe('https://test.com');
      });
    });

    describe('when a QR code id is not provided', () => {
      it('should throw error', async () => {
        try {
          await digitalIdentityService.getShareQrCode();
        } catch (error) {
          expect(error).toEqual(new TypeError('qrCodeId must be a string'));
        }
      });
    });

    describe('when an invalid response is returned', () => {
      [
        {
          error: 'QR code ID must be a string',
          json: '{"status":"a"}',
          status: 200,
        },
      ].forEach((invalidResponse) => {
        beforeEach(() => {
          setupResponse(invalidResponse.json, invalidResponse.status);
        });

        it('promise should reject', async () => {
          await expect(
            digitalIdentityService.getShareQrCode(qrCodeId),
          ).rejects.toThrow(invalidResponse.error);
        });
      });
    });

    describe('when an error response is received', () => {
      [
        {
          error: 'Bad Request',
          json: {
            error: 'INVALID_PAYLOAD',
            message: 'This is not quite right',
          },
          status: 400,
        },
        {
          error: 'Forbidden',
          json: { error: 'INVALID_ORG_STATUS', message: 'Org is not quite ok' },
          status: 403,
        },
        {
          error: 'Internal Server Error',
          json: '',
          status: 500,
        },
      ].forEach((invalidResponse) => {
        it('promise should reject', async () => {
          setupResponse(invalidResponse.json, invalidResponse.status);

          try {
            await digitalIdentityService.getShareQrCode(qrCodeId);
            expect.fail('should have failed but has not');
          } catch (err) {
            expect(err.message).toBe(invalidResponse.error);
            expect(err.status).toBe(invalidResponse.status);
            if (invalidResponse.json) {
              expect(err.code).toBe(invalidResponse.json.error);
              expect(err.reason).toBe(invalidResponse.json.message);
            }
          }
        });
      });
    });
  });
});
