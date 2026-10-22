import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import nock from 'nock';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as config from '../../config/index.js';
import {
  CreateFaceCaptureResourcePayloadBuilder,
  CreateSessionOverviewPdfPayloadBuilder,
  IDVClient,
  SessionSpecificationBuilder,
  UploadFaceCaptureImagePayloadBuilder,
} from '../../index.js';
import Media from '../../src/data_type/media.js';
import { IDVService } from '../../src/idv_service/index.js';
import CreateSessionResult from '../../src/idv_service/session/create/create.session.result.js';
import CaptureResponse from '../../src/idv_service/session/retrieve/configuration/capture/capture.response.js';
import SessionConfigurationResponse from '../../src/idv_service/session/retrieve/configuration/session.configuration.response.js';
import CreateFaceCaptureResourceResponse from '../../src/idv_service/session/retrieve/create.face.capture.resource.response.js';
import SessionTrackedDevicesResponse from '../../src/idv_service/session/retrieve/devices/session.tracked.devices.response.js';
import GetSessionResult from '../../src/idv_service/session/retrieve/get.session.result.js';
import SupportedDocumentResponse from '../../src/idv_service/support/supported.documents.response.js';

const GENERIC_API_PATH = '/idverify/v1';

const PEM_STRING = fs.readFileSync(
  './tests/sample-data/keys/node-sdk-test.pem',
  'utf8',
);
const APP_ID = randomUUID();
const SESSION_ID = 'some-session-id';
const RESOURCE_ID = 'some-resource-id';
const MEDIA_ID = 'some-media-id';

describe.each([
  [
    'default',
    {
      apiUrlDomain: config.yoti.idvApi.replace(GENERIC_API_PATH, ''),
      apiUrlPath: GENERIC_API_PATH,
      useDefaultApiUrl: true,
    },
  ],
  [
    'custom options.apiUrl',
    {
      apiUrlDomain: 'https://some.api.com',
      apiUrlPath: GENERIC_API_PATH,
      useDefaultApiUrl: false,
    },
  ],
])(
  'IDVClient (%s)',
  (description, { apiUrlDomain, apiUrlPath, useDefaultApiUrl }) => {
    const createSessionUriRegExp = new RegExp(
      `${apiUrlPath}/sessions\\?sdkId=${APP_ID}`,
    );
    const sessionUriRegExp = new RegExp(
      `${apiUrlPath}/sessions/${SESSION_ID}\\?sdkId=${APP_ID}`,
    );
    const sessionMediaUriRegExp = new RegExp(
      `${apiUrlPath}/sessions/${SESSION_ID}/media/${MEDIA_ID}/content\\?sdkId=${APP_ID}`,
    );
    const supportedDocumentsUriRegExp = new RegExp(
      `${apiUrlPath}/supported-documents`,
    );
    const sessionConfigUriRegExp = new RegExp(
      `/sessions/${SESSION_ID}/configuration`,
    );
    const sessionTrackedDevicesUriRegExp = new RegExp(
      `/sessions/${SESSION_ID}/tracked-devices`,
    );
    const faceCaptureCreateUri = new RegExp(
      `^/idverify/v1/sessions/${SESSION_ID}/resources/face-capture`,
    );
    const createSessionOverviewPdfUri = new RegExp(
      `^/idverify/v1/sessions/${SESSION_ID}/pdf`,
    );
    const uploadFaceCaptureImageUri = new RegExp(
      `^/idverify/v1/sessions/${SESSION_ID}/resources/face-capture/${RESOURCE_ID}/image`,
    );

    let idvClient;

    beforeEach(() => {
      if (useDefaultApiUrl) {
        idvClient = new IDVClient(APP_ID, PEM_STRING);
      } else {
        idvClient = new IDVClient(APP_ID, PEM_STRING, {
          apiUrl: apiUrlDomain + apiUrlPath,
        });
      }
    });

    afterEach(() => {
      nock.cleanAll();
    });

    describe('#createSession', () => {
      const sessionSpec = new SessionSpecificationBuilder().build();

      const setupResponse = (responseBody, responseStatusCode = 200) => {
        nock(apiUrlDomain)
          .post(createSessionUriRegExp, JSON.stringify(sessionSpec))
          .reply(responseStatusCode, responseBody);
      };

      beforeEach(() => {
        setupResponse(JSON.stringify({}));
      });

      it('should return a session response', async () => {
        const result = await idvClient.createSession(sessionSpec);
        expect(result).toBeInstanceOf(CreateSessionResult);
      });
    });

    describe('#getSession', () => {
      const setupResponse = (responseBody, responseStatusCode = 200) => {
        nock(apiUrlDomain)
          .get(sessionUriRegExp)
          .reply(responseStatusCode, responseBody);
      };

      beforeEach(() => {
        setupResponse(
          JSON.stringify({
            session_id: SESSION_ID,
          }),
        );
      });

      it('should return a IDV session', async () => {
        const result = await idvClient.getSession(SESSION_ID);
        expect(result).toBeInstanceOf(GetSessionResult);
        expect(result.getSessionId()).toBe(SESSION_ID);
      });
    });

    describe('#deleteSession', () => {
      const setupResponse = (responseStatusCode = 204) => {
        nock(apiUrlDomain).delete(sessionUriRegExp).reply(responseStatusCode);
      };

      beforeEach(() => {
        setupResponse();
      });

      it('should have no response', async () => {
        const result = await idvClient.deleteSession(SESSION_ID);
        expect(result).toBeUndefined();
      });
    });

    describe('#getMediaContent', () => {
      const setupResponse = () => {
        nock(apiUrlDomain).get(sessionMediaUriRegExp).reply(200, '', {
          'Content-Type': 'image/jpeg',
        });
      };

      beforeEach(() => {
        setupResponse();
      });

      it('should return media', async () => {
        const result = await idvClient.getMediaContent(SESSION_ID, MEDIA_ID);
        expect(result).toBeInstanceOf(Media);
      });
    });

    describe('#deleteMediaContent', () => {
      const setupResponse = (responseStatusCode = 204) => {
        nock(apiUrlDomain)
          .delete(sessionMediaUriRegExp)
          .reply(responseStatusCode);
      };

      beforeEach(() => {
        setupResponse();
      });

      it('should have no response', async () => {
        const result = await idvClient.deleteMediaContent(SESSION_ID, MEDIA_ID);
        expect(result).toBeUndefined();
      });
    });

    describe('#getSupportedDocuments', () => {
      const setupResponse = (responseBody, responseStatusCode = 200) => {
        nock(apiUrlDomain)
          .get(supportedDocumentsUriRegExp)
          .reply(responseStatusCode, responseBody);
      };

      let spyOnIDVServiceRelatedMethod;

      beforeEach(() => {
        setupResponse(JSON.stringify({}));
        spyOnIDVServiceRelatedMethod = vi.spyOn(
          IDVService.prototype,
          'getSupportedDocuments',
        );
      });

      afterEach(() => {
        spyOnIDVServiceRelatedMethod.mockRestore();
      });

      describe('when a valid response is returned', () => {
        it('should return SupportedDocumentResponse', async (done) => {
          const result = await idvClient.getSupportedDocuments();
          expect(result).toBeInstanceOf(SupportedDocumentResponse);
          expect(spyOnIDVServiceRelatedMethod).toHaveBeenCalledTimes(1);
          expect(spyOnIDVServiceRelatedMethod).not.toHaveBeenCalledWith(true);
        });
      });

      describe('when includeNonLatin is passed', () => {
        it('should return SupportedDocumentResponse', async (done) => {
          const result = await idvClient.getSupportedDocuments(true);
          expect(result).toBeInstanceOf(SupportedDocumentResponse);
          expect(spyOnIDVServiceRelatedMethod).toHaveBeenCalledTimes(1);
          expect(spyOnIDVServiceRelatedMethod).toHaveBeenCalledWith(true);
        });
      });
    });

    describe('#getSessionConfiguration', () => {
      const setupResponse = (responseBody, responseStatusCode = 200) => {
        nock(apiUrlDomain)
          .get(sessionConfigUriRegExp)
          .reply(responseStatusCode, responseBody);
      };

      beforeEach(() => {
        setupResponse(
          JSON.stringify({
            session_id: SESSION_ID,
            client_session_token_ttl: 123,
            requested_checks: [],
            capture: {
              biometric_consent: '',
            },
          }),
        );
      });

      it('should return an IDV session configuration', async (done) => {
        const result = await idvClient.getSessionConfiguration(SESSION_ID);
        expect(result).toBeInstanceOf(SessionConfigurationResponse);
        expect(result.getSessionId()).toBe(SESSION_ID);
        expect(result.getClientSessionTokenTtl()).toBe(123);
        expect(result.getRequestedChecks()).toEqual([]);
        expect(result.getCapture()).toBeInstanceOf(CaptureResponse);
      });
    });

    describe('#getSessionTrackedDevices', () => {
      const setupResponse = (responseBody, responseStatusCode = 200) => {
        nock(apiUrlDomain)
          .get(sessionTrackedDevicesUriRegExp)
          .reply(responseStatusCode, responseBody);
      };

      beforeEach(() => {
        setupResponse(
          JSON.stringify([
            {
              event: 'CONFIG_FIRST_LOADED',
              created: '2021-06-11T11:39:24Z',
              device: {
                client_version: '2.12.0',
              },
            },
            {
              event: 'RESOURCE_CREATED',
              resource_id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
              created: '2021-06-11T11:39:24Z',
              device: {
                client_version: '2.12.0',
              },
            },
            {
              event: 'CLIENT_SESSION_TOKEN_DELETED',
              created: '2021-06-11T11:39:24Z',
              device: {
                client_version: '2.12.0',
              },
            },
          ]),
        );
      });

      it('should return an IDV session tracked devices', async (done) => {
        const result = await idvClient.getSessionTrackedDevices(SESSION_ID);
        expect(result).toBeInstanceOf(SessionTrackedDevicesResponse);
        expect(result.getDeviceEvents()).toHaveLength(3);
      });
    });

    describe('#deleteSessionTrackedDevices', () => {
      const setupResponse = (responseStatusCode = 204) => {
        nock(apiUrlDomain)
          .delete(sessionTrackedDevicesUriRegExp)
          .reply(responseStatusCode);
      };

      beforeEach(() => {
        setupResponse();
      });

      it('should have no response', async (done) => {
        const result = await idvClient.deleteSessionTrackedDevices(
          SESSION_ID,
          MEDIA_ID,
        );
        expect(result).toBeUndefined();
      });
    });

    describe('#createFaceCaptureResource', () => {
      const createFaceCaptureResourcePayload =
        new CreateFaceCaptureResourcePayloadBuilder()
          .withRequirementId('abc')
          .build();

      const setupResponse = (responseBody, responseStatusCode = 200) => {
        nock(apiUrlDomain)
          .post(
            faceCaptureCreateUri,
            JSON.stringify(createFaceCaptureResourcePayload),
          )
          .reply(responseStatusCode, responseBody);
      };

      beforeEach(() => {
        setupResponse(JSON.stringify({ id: 'abc', frames: 5 }));
      });

      it('should return a create face capture resource response', async (done) => {
        const result = await idvClient.createFaceCaptureResource(
          SESSION_ID,
          createFaceCaptureResourcePayload,
        );
        expect(result).toBeInstanceOf(CreateFaceCaptureResourceResponse);
      });
    });

    describe('#uploadFaceCaptureImage', () => {
      const uploadFaceCaptureImagePayload =
        new UploadFaceCaptureImagePayloadBuilder()
          .forPngImage()
          .withImageContents(Buffer.from('abc'))
          .build();

      const setupResponse = (responseBody, responseStatusCode = 200) => {
        nock(apiUrlDomain)
          .put(uploadFaceCaptureImageUri)
          .reply(responseStatusCode, responseBody);
      };

      beforeEach(() => {
        setupResponse();
      });

      it('should succeed uploading the image', async (done) => {
        const result = await idvClient.uploadFaceCaptureImage(
          SESSION_ID,
          RESOURCE_ID,
          uploadFaceCaptureImagePayload,
        );
        expect(result).toBeDefined();
      });
    });

    describe('#createSessionOverviewPdf', () => {
      const createSessionOverviewPdfPayload =
        new CreateSessionOverviewPdfPayloadBuilder()
          .withIncludeImages(true)
          .withIncludeExtractedText(false)
          .build();

      const setupResponse = () => {
        nock(apiUrlDomain)
          .post(
            createSessionOverviewPdfUri,
            JSON.stringify(createSessionOverviewPdfPayload),
          )
          .reply(200, Buffer.from('a-pdf'), {
            'Content-Type': 'application/pdf',
          });
      };

      beforeEach(() => {
        setupResponse();
      });

      it('should return media', async (done) => {
        const result = await idvClient.createSessionOverviewPdf(
          SESSION_ID,
          createSessionOverviewPdfPayload,
        );
        expect(result).toBeInstanceOf(Media);
      });
    });
  },
);

describe('IDVClient constructor', () => {
  describe('legacy signature - (sdkId, authOrPem, options) with authOrPem as PEM', () => {
    it('should succeed when passing correct parameters (pem as string)', () => {
      expect(
        () => new IDVClient('some-sdk-id', 'some-pem', { apiUrl: 'some-url' }),
      ).not.toThrow();
    });

    it('should succeed when passing correct parameters (pem as Buffer)', () => {
      expect(
        () =>
          new IDVClient('some-sdk-id', Buffer.from('some-pem'), {
            apiUrl: 'some-url',
          }),
      ).not.toThrow();
    });

    it('should throw when "authOrPem" is not provided', () => {
      expect(
        () => new IDVClient('some-sdk-id', null, { apiUrl: 'some-url' }),
      ).toThrow('authOrPem cannot be null or empty');
    });
  });
  describe('updated signature (sdkId, authOrPem, options) with authOrPem as auth', () => {
    describe('with auth of type SIGNED_REQUEST', () => {
      it('should succeed with auth.pem as string', () => {
        expect(
          () =>
            new IDVClient(
              'some-sdk-id',
              { type: 'SIGNED_REQUEST', pem: 'some-pem' },
              { apiUrl: 'some-url' },
            ),
        ).not.toThrow();
      });

      it('should succeed with auth.pem as Buffer', () => {
        expect(
          () =>
            new IDVClient(
              'some-sdk-id',
              { type: 'SIGNED_REQUEST', pem: Buffer.from('some-pem') },
              { apiUrl: 'some-url' },
            ),
        ).not.toThrow();
      });

      it('should throw with auth.pem invalid', () => {
        expect(
          () =>
            new IDVClient(
              'some-sdk-id',
              { type: 'SIGNED_REQUEST', pem: 123 },
              { apiUrl: 'some-url' },
            ),
        ).toThrow('auth.pem must be a string');
      });

      it('should throw with auth.pem missing', () => {
        expect(
          () =>
            new IDVClient(
              'some-sdk-id',
              { type: 'SIGNED_REQUEST' },
              { apiUrl: 'some-url' },
            ),
        ).toThrow('auth.pem cannot be null or empty');
      });
    });
    describe('with auth of type OAUTH_TOKEN', () => {
      it('should succeed with auth.pem as string', () => {
        expect(
          () =>
            new IDVClient(
              'some-sdk-id',
              { type: 'OAUTH_TOKEN', pem: 'some-pem' },
              { apiUrl: 'some-url' },
            ),
        ).not.toThrow();
      });

      it('should succeed with auth.pem as Buffer', () => {
        expect(
          () =>
            new IDVClient(
              'some-sdk-id',
              { type: 'OAUTH_TOKEN', pem: Buffer.from('some-pem') },
              { apiUrl: 'some-url' },
            ),
        ).not.toThrow();
      });

      it('should throw with auth.pem invalid', () => {
        expect(
          () =>
            new IDVClient(
              'some-sdk-id',
              { type: 'OAUTH_TOKEN', pem: 123 },
              { apiUrl: 'some-url' },
            ),
        ).toThrow('auth.pem must be a string');
      });

      it('should throw with auth.pem missing', () => {
        expect(
          () =>
            new IDVClient(
              'some-sdk-id',
              { type: 'OAUTH_TOKEN' },
              { apiUrl: 'some-url' },
            ),
        ).toThrow('auth.pem cannot be null or empty');
      });
    });
    describe('with auth of type SINGLE_TOKEN', () => {
      it('should succeed with auth.token as string', () => {
        expect(
          () =>
            new IDVClient(
              'some-sdk-id',
              { type: 'SINGLE_TOKEN', token: 'some-token' },
              { apiUrl: 'some-url' },
            ),
        ).not.toThrow();
      });

      it('should throw with auth.pem invalid', () => {
        expect(
          () =>
            new IDVClient(
              'some-sdk-id',
              { type: 'SINGLE_TOKEN', token: 123 },
              { apiUrl: 'some-url' },
            ),
        ).toThrow('auth.token must be a string');
      });

      it('should throw with auth.pem missing', () => {
        expect(
          () =>
            new IDVClient(
              'some-sdk-id',
              { type: 'SINGLE_TOKEN' },
              { apiUrl: 'some-url' },
            ),
        ).toThrow('auth.token cannot be null or empty');
      });
    });
    describe('with invalid auth', () => {
      it('should throw with auth is not an object', () => {
        expect(
          () => new IDVClient('some-sdk-id', true, { apiUrl: 'some-url' }),
        ).toThrow('auth must be a plain object');
      });

      it('should throw with auth.type missing', () => {
        expect(
          () =>
            new IDVClient('some-sdk-id', { pem: 123 }, { apiUrl: 'some-url' }),
        ).toThrow('auth.type must be a string');
      });

      it('should throw with auth.type invalid', () => {
        expect(
          () =>
            new IDVClient(
              'some-sdk-id',
              { type: 'SOMETHING', pem: 123 },
              { apiUrl: 'some-url' },
            ),
        ).toThrow('auth.type is not an accepted value');
      });
    });
  });
});
