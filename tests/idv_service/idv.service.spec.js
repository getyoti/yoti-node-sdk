import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import nock from 'nock';
import { afterEach, beforeEach, describe, expect, it, test, vi } from 'vitest';
import { yoti } from '../../config/index.js';
import Media from '../../src/data_type/media.js';
import AddApplicantFaceResult from '../../src/idv_service/applicant/create/add.applicant.face.result.js';
import ApplicantFaceBuilder from '../../src/idv_service/applicant/create/applicant.face.builder.js';
import ApplicantPayloadBuilder from '../../src/idv_service/applicant/create/applicant.payload.builder.js';
import CreateApplicantResult from '../../src/idv_service/applicant/create/create.applicant.result.js';
import CreatePoolResult from '../../src/idv_service/applicant/create/create.pool.result.js';
import PoolPayloadBuilder from '../../src/idv_service/applicant/create/pool.payload.builder.js';
import GetApplicantResult from '../../src/idv_service/applicant/retrieve/get.applicant.result.js';
import GetPoolResult from '../../src/idv_service/applicant/retrieve/get.pool.result.js';
import IDVService from '../../src/idv_service/idv.service.js';
import CreateSessionResult from '../../src/idv_service/session/create/create.session.result.js';
import CreateFaceCaptureResourcePayloadBuilder from '../../src/idv_service/session/create/face_capture/create.face.capture.resource.payload.builder.js';
import UploadFaceCaptureImagePayloadBuilder from '../../src/idv_service/session/create/face_capture/upload.face.capture.image.payload.builder.js';
import CreateSessionOverviewPdfPayloadBuilder from '../../src/idv_service/session/create/pdf/create.session.overview.pdf.payload.builder.js';
import SessionSpecificationBuilder from '../../src/idv_service/session/create/session.specification.builder.js';
import CaptureResponse from '../../src/idv_service/session/retrieve/configuration/capture/capture.response.js';
import SessionConfigurationResponse from '../../src/idv_service/session/retrieve/configuration/session.configuration.response.js';
import CreateFaceCaptureResourceResponse from '../../src/idv_service/session/retrieve/create.face.capture.resource.response.js';
import SessionTrackedDevicesResponse from '../../src/idv_service/session/retrieve/devices/session.tracked.devices.response.js';
import GetSessionResult from '../../src/idv_service/session/retrieve/get.session.result.js';
import SupportedDocumentResponse from '../../src/idv_service/support/supported.documents.response.js';

const PEM_STRING = fs.readFileSync(
  './tests/sample-data/keys/node-sdk-test.pem',
  'utf8',
);
const SESSION_ID = 'some-session-id';
const RESOURCE_ID = 'some-resource-id';
const MEDIA_ID = 'some-media-id';
const APPLICANT_ID = 'some-applicant-id';
const FACE_ID = 'some-face-id';
const POOL_ID = 'some-pool-id';
const APP_ID = randomUUID();

const SESSION_CREATE_URI = new RegExp(
  `^/idverify/v1/sessions\\?sdkId=${APP_ID}`,
);
const SESSION_URI = new RegExp(
  `^/idverify/v1/sessions/${SESSION_ID}\\?sdkId=${APP_ID}`,
);
const SESSION_CONFIG_URI = new RegExp(
  `^/idverify/v1/sessions/${SESSION_ID}/configuration`,
);
const SESSION_TRACKED_DEVICES_URI = new RegExp(
  `^/idverify/v1/sessions/${SESSION_ID}/tracked-devices`,
);
const FACE_CAPTURE_CREATE_URI = new RegExp(
  `^/idverify/v1/sessions/${SESSION_ID}/resources/face-capture`,
);
const UPLOAD_FACE_CAPTURE_IMAGE_URI = new RegExp(
  `^/idverify/v1/sessions/${SESSION_ID}/resources/face-capture/${RESOURCE_ID}/image`,
);
const MEDIA_URI = new RegExp(
  `^/idverify/v1/sessions/${SESSION_ID}/media/${MEDIA_ID}/content\\?sdkId=${APP_ID}`,
);
const OVERVIEW_PDF_URI = new RegExp(
  `^/idverify/v1/sessions/${SESSION_ID}/pdf\\?sdkId=${APP_ID}`,
);
const SUPPORTED_DOCUMENTS_URI = /^\/idverify\/v1\/supported-documents/;
const APPLICANTS_URI = new RegExp(`^/idverify/v1/applicants\\?sdkId=${APP_ID}`);
const APPLICANT_URI = new RegExp(
  `^/idverify/v1/applicants/${APPLICANT_ID}\\?sdkId=${APP_ID}`,
);
const APPLICANT_FACES_URI = new RegExp(
  `^/idverify/v1/applicants/${APPLICANT_ID}/faces\\?sdkId=${APP_ID}`,
);
const APPLICANT_FACE_URI = new RegExp(
  `^/idverify/v1/applicants/${APPLICANT_ID}/faces/${FACE_ID}\\?sdkId=${APP_ID}`,
);
const POOLS_URI = new RegExp(`^/idverify/v1/pools\\?sdkId=${APP_ID}`);
const POOL_URI = new RegExp(`^/idverify/v1/pools/${POOL_ID}\\?sdkId=${APP_ID}`);
const POOL_APPLICANTS_URI = new RegExp(
  `^/idverify/v1/pools/${POOL_ID}/applicants\\?sdkId=${APP_ID}`,
);
const POOL_APPLICANT_URI = new RegExp(
  `^/idverify/v1/pools/${POOL_ID}/applicants/${APPLICANT_ID}\\?sdkId=${APP_ID}`,
);
const SOME_CODE = 'SOME_CODE';
const SOME_MESSAGE = 'SOME_MESSAGE';
const SOME_ERROR_RESPONSE = JSON.stringify({
  code: SOME_CODE,
  message: SOME_MESSAGE,
});
const SOME_ERROR_MESSAGE = `${SOME_CODE} - ${SOME_MESSAGE}`;
const JSON_RESPONSE_HEADERS = { 'Content-Type': 'application/json' };

describe('IDVService', () => {
  let idvService;
  let consoleLog;

  beforeEach(() => {
    idvService = new IDVService(APP_ID, PEM_STRING);
    consoleLog = vi.spyOn(global.console, 'log');
  });

  afterEach(() => {
    consoleLog.mockRestore();
  });

  describe('#createSession', () => {
    let sessionSpec;

    beforeEach(() => {
      sessionSpec = new SessionSpecificationBuilder().build();
    });

    describe('when a valid response is returned', () => {
      it('should return a session response', async () => {
        nock(yoti.idvApi)
          .post(SESSION_CREATE_URI, JSON.stringify(sessionSpec))
          .reply(
            200,
            JSON.stringify({
              client_session_token_ttl: 30,
              client_session_token: 'some-token',
              session_id: 'some-id',
            }),
          );

        const result = await idvService.createSession(sessionSpec);
        expect(result).toBeInstanceOf(CreateSessionResult);
        expect(result.getClientSessionTokenTtl()).toBe(30);
        expect(result.getClientSessionToken()).toBe('some-token');
        expect(result.getSessionId()).toBe('some-id');
      });
    });
    describe('when an invalid response code is returned', () => {
      it('should log error and reject', async () => {
        nock(yoti.idvApi)
          .post(SESSION_CREATE_URI, JSON.stringify(sessionSpec))
          .reply(400);

        await expect(idvService.createSession(sessionSpec)).rejects.toThrow(
          'Bad Request',
        );
        expect(consoleLog).toHaveBeenCalledWith(
          'Error getting data from Yoti API: Bad Request',
        );
      });
    });
    describe('when an invalid response code is returned with body', () => {
      it('should log error and reject with response body', async () => {
        nock(yoti.idvApi)
          .post(SESSION_CREATE_URI, JSON.stringify(sessionSpec))
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(idvService.createSession(sessionSpec)).rejects.toThrow(
          SOME_ERROR_MESSAGE,
        );
        expect(consoleLog).toHaveBeenCalledWith(
          'Error getting data from Yoti API: Bad Request',
        );
      });
    });
    describe('when an invalid response body is returned', () => {
      it('should reject', async () => {
        nock(yoti.idvApi)
          .post(SESSION_CREATE_URI, JSON.stringify(sessionSpec))
          .reply(200, { client_session_token_ttl: { some: 'invalid ttl' } });

        await expect(idvService.createSession(sessionSpec)).rejects.toThrow(
          'client_session_token_ttl must be an integer',
        );
      });
    });
  });

  describe('#getSession', () => {
    describe('when a valid response is returned', () => {
      it('should return a IDV session', async () => {
        nock(yoti.idvApi)
          .get(SESSION_URI)
          .reply(200, JSON.stringify({ session_id: 'some-session-id' }));

        const result = await idvService.getSession(SESSION_ID);
        expect(result).toBeInstanceOf(GetSessionResult);
        expect(result.getSessionId()).toBe('some-session-id');
      });
    });
    describe('when response content is invalid', () => {
      it('should reject', async () => {
        nock(yoti.idvApi).get(SESSION_URI).reply(200, { session_id: {} });

        await expect(idvService.getSession(SESSION_ID)).rejects.toThrow(
          'session_id must be a string',
        );
      });
    });
    describe('when response code is invalid', () => {
      it('should reject', async () => {
        nock(yoti.idvApi).get(SESSION_URI).reply(400);

        await expect(idvService.getSession(SESSION_ID)).rejects.toThrow(
          'Bad Request',
        );
      });
    });
    describe('when response code is invalid with body', () => {
      it('should reject with response body and message', async () => {
        nock(yoti.idvApi)
          .get(SESSION_URI)
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(idvService.getSession(SESSION_ID)).rejects.toThrow(
          SOME_ERROR_MESSAGE,
        );
      });
    });
  });

  describe('#deleteSession', () => {
    describe('when a valid response is returned', () => {
      it('should have no response', async () => {
        nock(yoti.idvApi).delete(SESSION_URI).reply(204);

        const result = await idvService.deleteSession(SESSION_ID);
        expect(result).toBeUndefined();
      });
    });
    describe('when response code is invalid', () => {
      it('should reject', async () => {
        nock(yoti.idvApi).delete(SESSION_URI).reply(400);

        await expect(idvService.deleteSession(SESSION_ID)).rejects.toThrow(
          'Bad Request',
        );
      });
    });
    describe('when response code is invalid with body', () => {
      it('should reject with response message and body', async () => {
        nock(yoti.idvApi)
          .delete(SESSION_URI)
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(idvService.deleteSession(SESSION_ID)).rejects.toThrow(
          SOME_ERROR_MESSAGE,
        );
      });
    });
  });

  describe('#getMediaContent', () => {
    describe('when a valid response is returned', () => {
      test.each([
        ['image/jpeg'],
        ['image/png'],
        ['image/other'],
        ['image/jpeg; charset=UTF-8'],
        ['image/png; charset=UTF-8'],
      ])(
        '"%s" content type should return correct media type',
        async (contentType) => {
          nock(yoti.idvApi).get(MEDIA_URI).reply(200, '', {
            'Content-Type': contentType,
          });

          const result = await idvService.getMediaContent(SESSION_ID, MEDIA_ID);
          expect(result).toBeInstanceOf(Media);
        },
      );

      test.each([['content-type'], ['Content-Type']])(
        '%s header should be case-insensitive',
        async (contentType) => {
          nock(yoti.idvApi)
            .get(MEDIA_URI)
            .reply(200, '', {
              [contentType]: 'image/png',
            });

          const result = await idvService.getMediaContent(SESSION_ID, MEDIA_ID);
          expect(result).toBeInstanceOf(Media);
        },
      );
    });

    describe('when response has no content', () => {
      it('should return null', async () => {
        nock(yoti.idvApi).get(MEDIA_URI).reply(204, '');

        const result = await idvService.getMediaContent(SESSION_ID, MEDIA_ID);

        expect(result).toBe(null);
      });
    });
    describe('when response is invalid', () => {
      it('should reject', async () => {
        nock(yoti.idvApi).get(MEDIA_URI).reply(400);

        await expect(
          idvService.getMediaContent(SESSION_ID, MEDIA_ID),
        ).rejects.toThrow('Bad Request');
      });
    });
    describe('when response code is invalid with response body', () => {
      it('should reject with response message and body', async () => {
        nock(yoti.idvApi)
          .get(MEDIA_URI)
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(
          idvService.getMediaContent(SESSION_ID, MEDIA_ID),
        ).rejects.toThrow(SOME_ERROR_MESSAGE);
      });
    });
  });

  describe('#deleteMediaContent', () => {
    describe('when a valid response is returned', () => {
      it('should have no response', async () => {
        nock(yoti.idvApi).delete(MEDIA_URI).reply(204);

        const result = await idvService.deleteMediaContent(
          SESSION_ID,
          MEDIA_ID,
        );
        expect(result).toBeUndefined();
      });
    });
    describe('when response code is invalid', () => {
      it('should reject', async () => {
        nock(yoti.idvApi).delete(MEDIA_URI).reply(400);

        await expect(
          idvService.deleteMediaContent(SESSION_ID, MEDIA_ID),
        ).rejects.toThrow('Bad Request');
      });
    });
    describe('when response code is invalid with response body', () => {
      it('should reject with response message and body', async () => {
        nock(yoti.idvApi)
          .delete(MEDIA_URI)
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(
          idvService.deleteMediaContent(SESSION_ID, MEDIA_ID),
        ).rejects.toThrow(SOME_ERROR_MESSAGE);
      });
    });
  });

  describe('#getSupportedDocuments', () => {
    describe('when a valid response is returned', () => {
      it('should return SupportedDocumentResponse', async () => {
        nock(yoti.idvApi).get(SUPPORTED_DOCUMENTS_URI).reply(200, '{}');

        const result = await idvService.getSupportedDocuments();
        expect(result).toBeInstanceOf(SupportedDocumentResponse);
      });
    });
    describe('when includeNonLatin is passed', () => {
      it('should return SupportedDocumentResponse', async () => {
        nock(yoti.idvApi)
          .get(SUPPORTED_DOCUMENTS_URI)
          .query((queryParams) => queryParams.includeNonLatin === 'true')
          .reply(200, '{}');

        const result = await idvService.getSupportedDocuments(true);
        expect(result).toBeInstanceOf(SupportedDocumentResponse);
      });
    });
    describe('when response code is invalid', () => {
      it('should reject', async () => {
        nock(yoti.idvApi).get(SUPPORTED_DOCUMENTS_URI).reply(400);

        await expect(idvService.getSupportedDocuments()).rejects.toThrow(
          'Bad Request',
        );
      });
    });
    describe('when response code is invalid with response body', () => {
      it('should reject with response message and body', async () => {
        nock(yoti.idvApi)
          .get(SUPPORTED_DOCUMENTS_URI)
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(idvService.getSupportedDocuments()).rejects.toThrow(
          SOME_ERROR_MESSAGE,
        );
      });
    });
  });

  describe('#getSessionConfiguration', () => {
    describe('when a valid response is returned', () => {
      it('should return a session configuration', async () => {
        nock(yoti.idvApi)
          .get(SESSION_CONFIG_URI)
          .reply(
            200,
            JSON.stringify({
              session_id: SESSION_ID,
              client_session_token_ttl: 123,
              requested_checks: [],
              capture: {
                biometric_consent: '',
              },
            }),
          );

        const result = await idvService.getSessionConfiguration(SESSION_ID);
        expect(result).toBeInstanceOf(SessionConfigurationResponse);
        expect(result.getSessionId()).toBe(SESSION_ID);
        expect(result.getClientSessionTokenTtl()).toBe(123);
        expect(result.getRequestedChecks()).toEqual([]);
        expect(result.getCapture()).toBeInstanceOf(CaptureResponse);
      });
    });
    describe('when response content is invalid', () => {
      it('should reject', async () => {
        nock(yoti.idvApi)
          .get(SESSION_CONFIG_URI)
          .reply(200, { client_session_token_ttl: {} });

        await expect(
          idvService.getSessionConfiguration(SESSION_ID),
        ).rejects.toThrow('client_session_token_ttl must be a number');
      });
    });
    describe('when response code is invalid', () => {
      it('should reject', async () => {
        nock(yoti.idvApi).get(SESSION_CONFIG_URI).reply(400);

        await expect(
          idvService.getSessionConfiguration(SESSION_ID),
        ).rejects.toThrow('Bad Request');
      });
    });
    describe('when response code is invalid with body', () => {
      it('should reject with response body and message', async () => {
        nock(yoti.idvApi)
          .get(SESSION_CONFIG_URI)
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(
          idvService.getSessionConfiguration(SESSION_ID),
        ).rejects.toThrow(SOME_ERROR_MESSAGE);
      });
    });
  });

  describe('#getSessionTrackedDevices', () => {
    describe('when a valid response is returned', () => {
      it('should return a session tracked devices response', async () => {
        nock(yoti.idvApi)
          .get(SESSION_TRACKED_DEVICES_URI)
          .reply(
            200,
            JSON.stringify([
              {
                event: 'CONFIG_FIRST_LOADED',
                created: '2021-06-11T11:39:24Z',
                device: {
                  ip_address: '123.123.123.123',
                  ip_iso_country_code: 'GBR',
                  manufacture_name: 'Apple',
                  model_name: 'IphoneX',
                  os_name: 'MacOs',
                  os_version: '10.13.14',
                  browser_name: 'Chrome',
                  browser_version: '72.0.3626.119',
                  locale: 'en-GB',
                  client_version: '2.12.0',
                },
              },
              {
                event: 'RESOURCE_CREATED',
                resource_id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
                created: '2021-06-11T11:39:24Z',
                device: {
                  ip_address: '123.123.123.123',
                  ip_iso_country_code: 'GBR',
                  manufacture_name: 'Apple',
                  model_name: 'IphoneX',
                  os_name: 'MacOs',
                  os_version: '10.13.14',
                  browser_name: 'Chrome',
                  browser_version: '72.0.3626.119',
                  locale: 'en-GB',
                  client_version: '2.12.0',
                },
              },
              {
                event: 'CLIENT_SESSION_TOKEN_DELETED',
                created: '2021-06-11T11:39:24Z',
                device: {
                  ip_address: '123.123.123.123',
                  ip_iso_country_code: 'GBR',
                  manufacture_name: 'Apple',
                  model_name: 'IphoneX',
                  os_name: 'MacOs',
                  os_version: '10.13.14',
                  browser_name: 'Chrome',
                  browser_version: '72.0.3626.119',
                  locale: 'en-GB',
                  client_version: '2.12.0',
                },
              },
            ]),
          );

        const result = await idvService.getSessionTrackedDevices(SESSION_ID);
        expect(result).toBeInstanceOf(SessionTrackedDevicesResponse);
        expect(result.getDeviceEvents()).toHaveLength(3);
      });
    });
    describe('when response content is invalid', () => {
      it('should reject', async () => {
        nock(yoti.idvApi)
          .get(SESSION_TRACKED_DEVICES_URI)
          .reply(200, { rubbish: 'garbage' });

        await expect(
          idvService.getSessionTrackedDevices(SESSION_ID),
        ).rejects.toThrow('tracked devices must be an array');
      });
    });
    describe('when response code is invalid', () => {
      it('should reject', async () => {
        nock(yoti.idvApi).get(SESSION_TRACKED_DEVICES_URI).reply(400);

        await expect(
          idvService.getSessionTrackedDevices(SESSION_ID),
        ).rejects.toThrow('Bad Request');
      });
    });
    describe('when response code is invalid with body', () => {
      it('should reject with response body and message', async () => {
        nock(yoti.idvApi)
          .get(SESSION_TRACKED_DEVICES_URI)
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(
          idvService.getSessionTrackedDevices(SESSION_ID),
        ).rejects.toThrow(SOME_ERROR_MESSAGE);
      });
    });
  });

  describe('#deleteSessionTrackedDevices', () => {
    describe('when a valid response is returned', () => {
      it('should have no response', async () => {
        nock(yoti.idvApi).delete(SESSION_TRACKED_DEVICES_URI).reply(204);

        const result = await idvService.deleteSessionTrackedDevices(SESSION_ID);
        expect(result).toBeUndefined();
      });
    });
    describe('when response code is invalid', () => {
      it('should reject', async () => {
        nock(yoti.idvApi).delete(SESSION_TRACKED_DEVICES_URI).reply(400);

        await expect(
          idvService.deleteSessionTrackedDevices(SESSION_ID),
        ).rejects.toThrow('Bad Request');
      });
    });
    describe('when response code is invalid with response body', () => {
      it('should reject with response message and body', async () => {
        nock(yoti.idvApi)
          .delete(SESSION_TRACKED_DEVICES_URI)
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(
          idvService.deleteSessionTrackedDevices(SESSION_ID),
        ).rejects.toThrow(SOME_ERROR_MESSAGE);
      });
    });
  });

  describe('#createFaceCaptureResource', () => {
    let createFaceCaptureResourcePayload;

    beforeEach(() => {
      createFaceCaptureResourcePayload =
        new CreateFaceCaptureResourcePayloadBuilder()
          .withRequirementId('abc')
          .build();
    });

    describe('when a valid response is returned', () => {
      it('should return a session response', async () => {
        nock(yoti.idvApi)
          .post(
            FACE_CAPTURE_CREATE_URI,
            JSON.stringify(createFaceCaptureResourcePayload),
          )
          .reply(
            200,
            JSON.stringify({
              id: '123',
              frames: 2,
            }),
          );

        const result = await idvService.createFaceCaptureResource(
          SESSION_ID,
          createFaceCaptureResourcePayload,
        );
        expect(result).toBeInstanceOf(CreateFaceCaptureResourceResponse);
        expect(result.getId()).toBe('123');
        expect(result.getFrames()).toBe(2);
      });
    });
    describe('when an invalid response code is returned', () => {
      it('should log error and reject', async () => {
        nock(yoti.idvApi)
          .post(
            FACE_CAPTURE_CREATE_URI,
            JSON.stringify(createFaceCaptureResourcePayload),
          )
          .reply(400);

        await expect(
          idvService.createFaceCaptureResource(
            SESSION_ID,
            createFaceCaptureResourcePayload,
          ),
        ).rejects.toThrow('Bad Request');

        expect(consoleLog).toHaveBeenCalledWith(
          'Error getting data from Yoti API: Bad Request',
        );
      });
    });
    describe('when an invalid response code is returned with body', () => {
      it('should log error and reject with response body', async () => {
        nock(yoti.idvApi)
          .post(
            FACE_CAPTURE_CREATE_URI,
            JSON.stringify(createFaceCaptureResourcePayload),
          )
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(
          idvService.createFaceCaptureResource(
            SESSION_ID,
            createFaceCaptureResourcePayload,
          ),
        ).rejects.toThrow(SOME_ERROR_MESSAGE);

        expect(consoleLog).toHaveBeenCalledWith(
          'Error getting data from Yoti API: Bad Request',
        );
      });
    });
    describe('when an invalid response body is returned', () => {
      it('should reject', async () => {
        nock(yoti.idvApi)
          .post(
            FACE_CAPTURE_CREATE_URI,
            JSON.stringify(createFaceCaptureResourcePayload),
          )
          .reply(200, { id: { some: 'invalid ttl' } });

        await expect(
          idvService.createFaceCaptureResource(
            SESSION_ID,
            createFaceCaptureResourcePayload,
          ),
        ).rejects.toThrow('resourceData.id must be a string');
      });
    });
  });

  describe('#uploadFaceCaptureImage', () => {
    let uploadFaceCaptureImagePayload;

    beforeEach(() => {
      uploadFaceCaptureImagePayload = new UploadFaceCaptureImagePayloadBuilder()
        .forPngImage()
        .withImageContents(Buffer.from('abc'))
        .build();
    });

    describe('when a valid response is returned', () => {
      it('should return a session response', async () => {
        nock(yoti.idvApi).put(UPLOAD_FACE_CAPTURE_IMAGE_URI).reply(200);

        const result = await idvService.uploadFaceCaptureImage(
          SESSION_ID,
          RESOURCE_ID,
          uploadFaceCaptureImagePayload,
        );
        expect(result).toBeDefined();
      });
    });
    describe('when an invalid response code is returned', () => {
      it('should log error and reject', async () => {
        nock(yoti.idvApi).put(UPLOAD_FACE_CAPTURE_IMAGE_URI).reply(400);

        await expect(
          idvService.uploadFaceCaptureImage(
            SESSION_ID,
            RESOURCE_ID,
            uploadFaceCaptureImagePayload,
          ),
        ).rejects.toThrow('Bad Request');

        expect(consoleLog).toHaveBeenCalledWith(
          'Error getting data from Yoti API: Bad Request',
        );
      });
    });
    describe('when an invalid response code is returned with body', () => {
      it('should log error and reject with response body', async () => {
        nock(yoti.idvApi)
          .put(UPLOAD_FACE_CAPTURE_IMAGE_URI)
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(
          idvService.uploadFaceCaptureImage(
            SESSION_ID,
            RESOURCE_ID,
            uploadFaceCaptureImagePayload,
          ),
        ).rejects.toThrow(SOME_ERROR_MESSAGE);

        expect(consoleLog).toHaveBeenCalledWith(
          'Error getting data from Yoti API: Bad Request',
        );
      });
    });
  });

  describe('#createSessionOverviewPdf', () => {
    const payload = new CreateSessionOverviewPdfPayloadBuilder()
      .withIncludeImages(true)
      .withIncludeExtractedText(false)
      .build();

    describe('when a valid response is returned', () => {
      test('should return correct media', async () => {
        nock(yoti.idvApi)
          .post(OVERVIEW_PDF_URI, JSON.stringify(payload))
          .reply(200, Buffer.from('a string instead of a PDF, for the test'), {
            'Content-Type': 'application/pdf',
          });

        const result = await idvService.createSessionOverviewPdf(
          SESSION_ID,
          payload,
        );
        expect(result).toBeInstanceOf(Media);

        expect(result.getMimeType()).toEqual('application/pdf');

        const contentConverted = result.getContent().toString();
        expect(contentConverted).toEqual(
          'a string instead of a PDF, for the test',
        );
      });
    });

    describe('when response is invalid', () => {
      it('should reject', async () => {
        nock(yoti.idvApi)
          .post(OVERVIEW_PDF_URI, JSON.stringify(payload))
          .reply(400);

        await expect(
          idvService.createSessionOverviewPdf(SESSION_ID, payload),
        ).rejects.toThrow('Bad Request');

        expect(consoleLog).toHaveBeenCalledWith(
          'Error getting data from Yoti API: Bad Request',
        );
      });
    });

    describe('when response code is invalid with response body', () => {
      it('should reject with response message and body', async () => {
        nock(yoti.idvApi)
          .post(OVERVIEW_PDF_URI, JSON.stringify(payload))
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(
          idvService.createSessionOverviewPdf(SESSION_ID, payload),
        ).rejects.toThrow(SOME_ERROR_MESSAGE);
      });
    });
  });

  describe('#createApplicant', () => {
    let applicantPayload;

    beforeEach(() => {
      const applicantFace = new ApplicantFaceBuilder()
        .withData('some-data')
        .build();
      applicantPayload = new ApplicantPayloadBuilder()
        .withApplicantFace(applicantFace)
        .build();
    });

    describe('when a valid response is returned (created with face)', () => {
      it('should return a create applicant result', async () => {
        nock(yoti.idvApi)
          .post(APPLICANTS_URI, JSON.stringify(applicantPayload))
          .reply(
            200,
            JSON.stringify({
              id: APPLICANT_ID,
              created_at: '2026-10-16T12:00:00.000Z',
              last_updated: '2026-11-18T20:00:00.000Z',
              faces: { archetype_face: 'first-face-id', faces: [] },
              pools: [],
            }),
          );

        const result = await idvService.createApplicant(applicantPayload);
        expect(result).toBeInstanceOf(CreateApplicantResult);
        expect(result.getId()).toBe(APPLICANT_ID);
        expect(result.getCreatedAt().toISOString()).toBe(
          '2026-10-16T12:00:00.000Z',
        );
        expect(result.getLastUpdated().toISOString()).toBe(
          '2026-11-18T20:00:00.000Z',
        );
        expect(result.getFaces().getArchetypeFace()).toBe('first-face-id');
        expect(result.getFaces().getFaces()).toHaveLength(0);
        expect(result.getPools()).toHaveLength(0);
      });
    });

    describe('when a valid response is returned (created without face)', () => {
      it('should return a create applicant result', async () => {
        nock(yoti.idvApi)
          .post(APPLICANTS_URI)
          .reply(
            200,
            JSON.stringify({
              id: APPLICANT_ID,
              created_at: '2026-10-16T12:00:00.000Z',
              last_updated: '2026-11-18T20:00:00.000Z',
              faces: { faces: [] },
              pools: [],
            }),
          );

        applicantPayload = new ApplicantPayloadBuilder().build();
        const result = await idvService.createApplicant(applicantPayload);
        expect(result).toBeInstanceOf(CreateApplicantResult);
        expect(result.getId()).toBe(APPLICANT_ID);
        expect(result.getCreatedAt().toISOString()).toBe(
          '2026-10-16T12:00:00.000Z',
        );
        expect(result.getLastUpdated().toISOString()).toBe(
          '2026-11-18T20:00:00.000Z',
        );
        expect(result.getFaces().getArchetypeFace()).toBeUndefined();
        expect(result.getFaces().getFaces()).toHaveLength(0);
        expect(result.getPools()).toHaveLength(0);
      });
    });

    describe('when an invalid response code is returned', () => {
      it('should log error and reject', async () => {
        nock(yoti.idvApi)
          .post(APPLICANTS_URI, JSON.stringify(applicantPayload))
          .reply(400);

        await expect(
          idvService.createApplicant(applicantPayload),
        ).rejects.toThrow('Bad Request');
        expect(consoleLog).toHaveBeenCalledWith(
          'Error getting data from Yoti API: Bad Request',
        );
      });
    });
    describe('when an invalid response code is returned with body', () => {
      it('should log error and reject with response body', async () => {
        nock(yoti.idvApi)
          .post(APPLICANTS_URI, JSON.stringify(applicantPayload))
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(
          idvService.createApplicant(applicantPayload),
        ).rejects.toThrow(SOME_ERROR_MESSAGE);
        expect(consoleLog).toHaveBeenCalledWith(
          'Error getting data from Yoti API: Bad Request',
        );
      });
    });
    describe('when an invalid response body is returned', () => {
      it('should reject', async () => {
        nock(yoti.idvApi)
          .post(APPLICANTS_URI, JSON.stringify(applicantPayload))
          .reply(200, { id: {} });

        await expect(
          idvService.createApplicant(applicantPayload),
        ).rejects.toThrow('id must be a string');
      });
    });
  });

  describe('#getApplicant', () => {
    describe('when a valid response is returned', () => {
      it('should return an applicant', async () => {
        nock(yoti.idvApi)
          .get(APPLICANT_URI)
          .reply(
            200,
            JSON.stringify({
              id: APPLICANT_ID,
              faces: { archetype_face: 'first-face', faces: ['other-face'] },
              pools: [
                { id: 'pool-1', label: 'Pool 1' },
                { id: 'pool-2', label: 'Pool 2' },
              ],
            }),
          );

        const result = await idvService.getApplicant(APPLICANT_ID);
        expect(result).toBeInstanceOf(GetApplicantResult);
        expect(result.getId()).toBe(APPLICANT_ID);

        expect(result.getFaces().getArchetypeFace()).toBe('first-face');
        expect(result.getFaces().getFaces()).toStrictEqual(['other-face']);

        expect(result.getPools()).toHaveLength(2);
        expect(result.getPools()[0].getId()).toBe('pool-1');
        expect(result.getPools()[0].getLabel()).toBe('Pool 1');
        expect(result.getPools()[1].getId()).toBe('pool-2');
        expect(result.getPools()[1].getLabel()).toBe('Pool 2');
      });
    });
    describe('when response content is invalid', () => {
      it('should reject', async () => {
        nock(yoti.idvApi).get(APPLICANT_URI).reply(200, { id: {} });

        await expect(idvService.getApplicant(APPLICANT_ID)).rejects.toThrow(
          'id must be a string',
        );
      });
    });
    describe('when response code is invalid', () => {
      it('should reject', async () => {
        nock(yoti.idvApi).get(APPLICANT_URI).reply(400);

        await expect(idvService.getApplicant(APPLICANT_ID)).rejects.toThrow(
          'Bad Request',
        );
      });
    });
    describe('when response code is invalid with body', () => {
      it('should reject with response body and message', async () => {
        nock(yoti.idvApi)
          .get(APPLICANT_URI)
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(idvService.getApplicant(APPLICANT_ID)).rejects.toThrow(
          SOME_ERROR_MESSAGE,
        );
      });
    });
  });

  describe('#deleteApplicant', () => {
    describe('when a valid response is returned', () => {
      it('should have no response', async () => {
        nock(yoti.idvApi).delete(APPLICANT_URI).reply(204);

        const result = await idvService.deleteApplicant(APPLICANT_ID);
        expect(result).toBeUndefined();
      });
    });
    describe('when response code is invalid', () => {
      it('should reject', async () => {
        nock(yoti.idvApi).delete(APPLICANT_URI).reply(400);

        await expect(idvService.deleteApplicant(APPLICANT_ID)).rejects.toThrow(
          'Bad Request',
        );
      });
    });
    describe('when response code is invalid with body', () => {
      it('should reject with response message and body', async () => {
        nock(yoti.idvApi)
          .delete(APPLICANT_URI)
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(idvService.deleteApplicant(APPLICANT_ID)).rejects.toThrow(
          SOME_ERROR_MESSAGE,
        );
      });
    });
  });

  describe('#addApplicantFace', () => {
    let applicantFace;

    beforeEach(() => {
      applicantFace = new ApplicantFaceBuilder().withData('some-data').build();
    });

    describe('when a valid response is returned', () => {
      it('should return an add applicant face result', async () => {
        nock(yoti.idvApi)
          .post(APPLICANT_FACES_URI, JSON.stringify({ face: applicantFace }))
          .reply(200, JSON.stringify({ id: FACE_ID }));

        const result = await idvService.addApplicantFace(
          APPLICANT_ID,
          applicantFace,
        );
        expect(result).toBeInstanceOf(AddApplicantFaceResult);
        expect(result.getId()).toBe(FACE_ID);
      });
    });
    describe('when an invalid response code is returned', () => {
      it('should log error and reject', async () => {
        nock(yoti.idvApi)
          .post(APPLICANT_FACES_URI, JSON.stringify({ face: applicantFace }))
          .reply(400);

        await expect(
          idvService.addApplicantFace(APPLICANT_ID, applicantFace),
        ).rejects.toThrow('Bad Request');
        expect(consoleLog).toHaveBeenCalledWith(
          'Error getting data from Yoti API: Bad Request',
        );
      });
    });
    describe('when an invalid response code is returned with body', () => {
      it('should log error and reject with response body', async () => {
        nock(yoti.idvApi)
          .post(APPLICANT_FACES_URI, JSON.stringify({ face: applicantFace }))
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(
          idvService.addApplicantFace(APPLICANT_ID, applicantFace),
        ).rejects.toThrow(SOME_ERROR_MESSAGE);
        expect(consoleLog).toHaveBeenCalledWith(
          'Error getting data from Yoti API: Bad Request',
        );
      });
    });
    describe('when an invalid response body is returned', () => {
      it('should reject', async () => {
        nock(yoti.idvApi)
          .post(APPLICANT_FACES_URI, JSON.stringify({ face: applicantFace }))
          .reply(200, { id: {} });

        await expect(
          idvService.addApplicantFace(APPLICANT_ID, applicantFace),
        ).rejects.toThrow('id must be a string');
      });
    });
  });

  describe('#removeApplicantFace', () => {
    describe('when a valid response is returned', () => {
      it('should have no response', async () => {
        nock(yoti.idvApi).delete(APPLICANT_FACE_URI).reply(204);

        const result = await idvService.removeApplicantFace(
          APPLICANT_ID,
          FACE_ID,
        );
        expect(result).toBeUndefined();
      });
    });
    describe('when response code is invalid', () => {
      it('should reject', async () => {
        nock(yoti.idvApi).delete(APPLICANT_FACE_URI).reply(400);

        await expect(
          idvService.removeApplicantFace(APPLICANT_ID, FACE_ID),
        ).rejects.toThrow('Bad Request');
      });
    });
    describe('when response code is invalid with body', () => {
      it('should reject with response message and body', async () => {
        nock(yoti.idvApi)
          .delete(APPLICANT_FACE_URI)
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(
          idvService.removeApplicantFace(APPLICANT_ID, FACE_ID),
        ).rejects.toThrow(SOME_ERROR_MESSAGE);
      });
    });
  });

  describe('#createPool', () => {
    let poolPayload;

    beforeEach(() => {
      poolPayload = new PoolPayloadBuilder().withLabel('some-label').build();
    });

    describe('when a valid response is returned', () => {
      it('should return a create pool result', async () => {
        nock(yoti.idvApi)
          .post(POOLS_URI, JSON.stringify(poolPayload))
          .reply(200, JSON.stringify({ id: POOL_ID, label: 'some-label' }));

        const result = await idvService.createPool(poolPayload);
        expect(result).toBeInstanceOf(CreatePoolResult);
        expect(result.getId()).toBe(POOL_ID);
        expect(result.getLabel()).toBe('some-label');
      });
    });
    describe('when an invalid response code is returned', () => {
      it('should log error and reject', async () => {
        nock(yoti.idvApi)
          .post(POOLS_URI, JSON.stringify(poolPayload))
          .reply(400);

        await expect(idvService.createPool(poolPayload)).rejects.toThrow(
          'Bad Request',
        );
        expect(consoleLog).toHaveBeenCalledWith(
          'Error getting data from Yoti API: Bad Request',
        );
      });
    });
    describe('when an invalid response code is returned with body', () => {
      it('should log error and reject with response body', async () => {
        nock(yoti.idvApi)
          .post(POOLS_URI, JSON.stringify(poolPayload))
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(idvService.createPool(poolPayload)).rejects.toThrow(
          SOME_ERROR_MESSAGE,
        );
        expect(consoleLog).toHaveBeenCalledWith(
          'Error getting data from Yoti API: Bad Request',
        );
      });
    });
    describe('when an invalid response body is returned', () => {
      it('should reject', async () => {
        nock(yoti.idvApi)
          .post(POOLS_URI, JSON.stringify(poolPayload))
          .reply(200, { id: {} });

        await expect(idvService.createPool(poolPayload)).rejects.toThrow(
          'id must be a string',
        );
      });
    });
  });

  describe('#deletePool', () => {
    describe('when a valid response is returned', () => {
      it('should have no response', async () => {
        nock(yoti.idvApi).delete(POOL_URI).reply(204);

        const result = await idvService.deletePool(POOL_ID);
        expect(result).toBeUndefined();
      });
    });
    describe('when response code is invalid', () => {
      it('should reject', async () => {
        nock(yoti.idvApi).delete(POOL_URI).reply(400);

        await expect(idvService.deletePool(POOL_ID)).rejects.toThrow(
          'Bad Request',
        );
      });
    });
    describe('when response code is invalid with body', () => {
      it('should reject with response message and body', async () => {
        nock(yoti.idvApi)
          .delete(POOL_URI)
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(idvService.deletePool(POOL_ID)).rejects.toThrow(
          SOME_ERROR_MESSAGE,
        );
      });
    });
  });

  describe('#getPool', () => {
    describe('when a valid response is returned', () => {
      it('should return a pool', async () => {
        nock(yoti.idvApi)
          .get(POOL_URI)
          .reply(
            200,
            JSON.stringify({ label: 'some-label', applicants: [APPLICANT_ID] }),
          );

        const result = await idvService.getPool(POOL_ID);
        expect(result).toBeInstanceOf(GetPoolResult);
        expect(result.getLabel()).toBe('some-label');
        expect(result.getApplicants()).toEqual([APPLICANT_ID]);
      });
    });
    describe('when response content is invalid', () => {
      it('should reject', async () => {
        nock(yoti.idvApi).get(POOL_URI).reply(200, { label: {} });

        await expect(idvService.getPool(POOL_ID)).rejects.toThrow(
          'label must be a string',
        );
      });
    });
    describe('when response code is invalid', () => {
      it('should reject', async () => {
        nock(yoti.idvApi).get(POOL_URI).reply(400);

        await expect(idvService.getPool(POOL_ID)).rejects.toThrow(
          'Bad Request',
        );
      });
    });
    describe('when response code is invalid with body', () => {
      it('should reject with response body and message', async () => {
        nock(yoti.idvApi)
          .get(POOL_URI)
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(idvService.getPool(POOL_ID)).rejects.toThrow(
          SOME_ERROR_MESSAGE,
        );
      });
    });
  });

  describe('#addApplicantToPool', () => {
    describe('when a valid response is returned', () => {
      it('should have no response', async () => {
        nock(yoti.idvApi)
          .post(
            POOL_APPLICANTS_URI,
            JSON.stringify({ applicant_id: APPLICANT_ID }),
          )
          .reply(200);

        const result = await idvService.addApplicantToPool(
          POOL_ID,
          APPLICANT_ID,
        );
        expect(result).toBeUndefined();
      });
    });
    describe('when an invalid response code is returned', () => {
      it('should log error and reject', async () => {
        nock(yoti.idvApi)
          .post(
            POOL_APPLICANTS_URI,
            JSON.stringify({ applicant_id: APPLICANT_ID }),
          )
          .reply(400);

        await expect(
          idvService.addApplicantToPool(POOL_ID, APPLICANT_ID),
        ).rejects.toThrow('Bad Request');
        expect(consoleLog).toHaveBeenCalledWith(
          'Error getting data from Yoti API: Bad Request',
        );
      });
    });
    describe('when an invalid response code is returned with body', () => {
      it('should log error and reject with response body', async () => {
        nock(yoti.idvApi)
          .post(
            POOL_APPLICANTS_URI,
            JSON.stringify({ applicant_id: APPLICANT_ID }),
          )
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(
          idvService.addApplicantToPool(POOL_ID, APPLICANT_ID),
        ).rejects.toThrow(SOME_ERROR_MESSAGE);
        expect(consoleLog).toHaveBeenCalledWith(
          'Error getting data from Yoti API: Bad Request',
        );
      });
    });
  });

  describe('#removeApplicantFromPool', () => {
    describe('when a valid response is returned', () => {
      it('should have no response', async () => {
        nock(yoti.idvApi).delete(POOL_APPLICANT_URI).reply(204);

        const result = await idvService.removeApplicantFromPool(
          POOL_ID,
          APPLICANT_ID,
        );
        expect(result).toBeUndefined();
      });
    });
    describe('when response code is invalid', () => {
      it('should reject', async () => {
        nock(yoti.idvApi).delete(POOL_APPLICANT_URI).reply(400);

        await expect(
          idvService.removeApplicantFromPool(POOL_ID, APPLICANT_ID),
        ).rejects.toThrow('Bad Request');
      });
    });
    describe('when response code is invalid with body', () => {
      it('should reject with response message and body', async () => {
        nock(yoti.idvApi)
          .delete(POOL_APPLICANT_URI)
          .reply(400, SOME_ERROR_RESPONSE, JSON_RESPONSE_HEADERS);

        await expect(
          idvService.removeApplicantFromPool(POOL_ID, APPLICANT_ID),
        ).rejects.toThrow(SOME_ERROR_MESSAGE);
      });
    });
  });
});
