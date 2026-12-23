import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import nock from 'nock';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { yoti } from '../../config/index.js';
import { IDVClient } from '../../src/client/index.js';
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

const GENERIC_API_PATH = '/idverify/v1';

const PEM_STRING = fs.readFileSync(
  './tests/sample-data/keys/node-sdk-test.pem',
  'utf8',
);
const APP_ID = randomUUID();
const SESSION_ID = 'some-session-id';
const RESOURCE_ID = 'some-resource-id';
const MEDIA_ID = 'some-media-id';
const APPLICANT_ID = 'some-applicant-id';
const FACE_ID = 'some-face-id';
const POOL_ID = 'some-pool-id';

describe.each([
  [
    'default',
    {
      apiUrlDomain: yoti.idvApi.replace(GENERIC_API_PATH, ''),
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
  (_description, { apiUrlDomain, apiUrlPath, useDefaultApiUrl }) => {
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
    const applicantsUriRegExp = new RegExp(
      `${apiUrlPath}/applicants\\?sdkId=${APP_ID}`,
    );
    const applicantUriRegExp = new RegExp(
      `${apiUrlPath}/applicants/${APPLICANT_ID}\\?sdkId=${APP_ID}`,
    );
    const applicantFacesUriRegExp = new RegExp(
      `${apiUrlPath}/applicants/${APPLICANT_ID}/faces\\?sdkId=${APP_ID}`,
    );
    const applicantFaceUriRegExp = new RegExp(
      `${apiUrlPath}/applicants/${APPLICANT_ID}/faces/${FACE_ID}\\?sdkId=${APP_ID}`,
    );
    const poolsUriRegExp = new RegExp(`${apiUrlPath}/pools\\?sdkId=${APP_ID}`);
    const poolUriRegExp = new RegExp(
      `${apiUrlPath}/pools/${POOL_ID}\\?sdkId=${APP_ID}`,
    );
    const poolApplicantsUriRegExp = new RegExp(
      `${apiUrlPath}/pools/${POOL_ID}/applicants\\?sdkId=${APP_ID}`,
    );
    const poolApplicantUriRegExp = new RegExp(
      `${apiUrlPath}/pools/${POOL_ID}/applicants/${APPLICANT_ID}\\?sdkId=${APP_ID}`,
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
        it('should return SupportedDocumentResponse', async () => {
          const result = await idvClient.getSupportedDocuments();
          expect(result).toBeInstanceOf(SupportedDocumentResponse);
          expect(spyOnIDVServiceRelatedMethod).toHaveBeenCalledTimes(1);
          expect(spyOnIDVServiceRelatedMethod).not.toHaveBeenCalledWith(true);
        });
      });

      describe('when includeNonLatin is passed', () => {
        it('should return SupportedDocumentResponse', async () => {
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

      it('should return an IDV session configuration', async () => {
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

      it('should return an IDV session tracked devices', async () => {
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

      it('should have no response', async () => {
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

      it('should return a create face capture resource response', async () => {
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

      it('should succeed uploading the image', async () => {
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

      it('should return media', async () => {
        const result = await idvClient.createSessionOverviewPdf(
          SESSION_ID,
          createSessionOverviewPdfPayload,
        );
        expect(result).toBeInstanceOf(Media);
      });
    });

    describe('#createApplicant', () => {
      const applicantFace = new ApplicantFaceBuilder()
        .withData('some-data')
        .build();
      const applicantPayload = new ApplicantPayloadBuilder()
        .withApplicantFace(applicantFace)
        .build();

      const setupResponse = (responseBody, responseStatusCode = 200) => {
        nock(apiUrlDomain)
          .post(applicantsUriRegExp, JSON.stringify(applicantPayload))
          .reply(responseStatusCode, responseBody);
      };

      beforeEach(() => {
        setupResponse(
          JSON.stringify({
            id: APPLICANT_ID,
            created_at: '2026-10-16T12:00:00.000Z',
            last_updated: '2026-11-18T20:00:00.000Z',
            faces: { archetype_face: 'face-id', faces: [] },
            pools: [],
          }),
        );
      });

      it('should return a create applicant result', async () => {
        const result = await idvClient.createApplicant(applicantPayload);
        expect(result).toBeInstanceOf(CreateApplicantResult);
      });
    });

    describe('#getApplicant', () => {
      const setupResponse = (responseBody, responseStatusCode = 200) => {
        nock(apiUrlDomain)
          .get(applicantUriRegExp)
          .reply(responseStatusCode, responseBody);
      };

      beforeEach(() => {
        setupResponse(
          JSON.stringify({
            id: APPLICANT_ID,
            faces: { archetype_face: 'face-id', faces: ['face-1'] },
            pools: [],
          }),
        );
      });

      it('should return an applicant', async () => {
        const result = await idvClient.getApplicant(APPLICANT_ID);
        expect(result).toBeInstanceOf(GetApplicantResult);
        expect(result.getId()).toBe(APPLICANT_ID);
      });
    });

    describe('#deleteApplicant', () => {
      const setupResponse = (responseStatusCode = 204) => {
        nock(apiUrlDomain).delete(applicantUriRegExp).reply(responseStatusCode);
      };

      beforeEach(() => {
        setupResponse();
      });

      it('should have no response', async () => {
        const result = await idvClient.deleteApplicant(APPLICANT_ID);
        expect(result).toBeUndefined();
      });
    });

    describe('#addApplicantFace', () => {
      const applicantFace = new ApplicantFaceBuilder()
        .withData('some-data')
        .build();

      const setupResponse = (responseBody, responseStatusCode = 200) => {
        nock(apiUrlDomain)
          .post(
            applicantFacesUriRegExp,
            JSON.stringify({ face: applicantFace }),
          )
          .reply(responseStatusCode, responseBody);
      };

      beforeEach(() => {
        setupResponse(JSON.stringify({ id: FACE_ID }));
      });

      it('should return an add applicant face result', async () => {
        const result = await idvClient.addApplicantFace(
          APPLICANT_ID,
          applicantFace,
        );
        expect(result).toBeInstanceOf(AddApplicantFaceResult);
      });
    });

    describe('#createPool', () => {
      const poolPayload = new PoolPayloadBuilder()
        .withLabel('some-label')
        .build();

      const setupResponse = (responseBody, responseStatusCode = 200) => {
        nock(apiUrlDomain)
          .post(poolsUriRegExp, JSON.stringify(poolPayload))
          .reply(responseStatusCode, responseBody);
      };

      beforeEach(() => {
        setupResponse(JSON.stringify({ id: POOL_ID, label: 'some-label' }));
      });

      it('should return a create pool result', async () => {
        const result = await idvClient.createPool(poolPayload);
        expect(result).toBeInstanceOf(CreatePoolResult);
      });
    });

    describe('#getPool', () => {
      const setupResponse = (responseBody, responseStatusCode = 200) => {
        nock(apiUrlDomain)
          .get(poolUriRegExp)
          .reply(responseStatusCode, responseBody);
      };

      beforeEach(() => {
        setupResponse(JSON.stringify({ label: 'some-label', applicants: [] }));
      });

      it('should return a pool', async () => {
        const result = await idvClient.getPool(POOL_ID);
        expect(result).toBeInstanceOf(GetPoolResult);
        expect(result.getLabel()).toBe('some-label');
      });
    });

    describe('#deletePool', () => {
      const setupResponse = (responseStatusCode = 204) => {
        nock(apiUrlDomain).delete(poolUriRegExp).reply(responseStatusCode);
      };

      beforeEach(() => {
        setupResponse();
      });

      it('should have no response', async () => {
        const result = await idvClient.deletePool(POOL_ID);
        expect(result).toBeUndefined();
      });
    });

    describe('#addApplicantToPool', () => {
      const setupResponse = (responseStatusCode = 200) => {
        nock(apiUrlDomain)
          .post(
            poolApplicantsUriRegExp,
            JSON.stringify({ applicant_id: APPLICANT_ID }),
          )
          .reply(responseStatusCode);
      };

      beforeEach(() => {
        setupResponse();
      });

      it('should have no response', async () => {
        const result = await idvClient.addApplicantToPool(
          POOL_ID,
          APPLICANT_ID,
        );
        expect(result).toBeUndefined();
      });
    });

    describe('#removeApplicantFace', () => {
      const setupResponse = (responseStatusCode = 204) => {
        nock(apiUrlDomain)
          .delete(applicantFaceUriRegExp)
          .reply(responseStatusCode);
      };

      beforeEach(() => {
        setupResponse();
      });

      it('should have no response', async () => {
        const result = await idvClient.removeApplicantFace(
          APPLICANT_ID,
          FACE_ID,
        );
        expect(result).toBeUndefined();
      });
    });

    describe('#removeApplicantFromPool', () => {
      const setupResponse = (responseStatusCode = 204) => {
        nock(apiUrlDomain)
          .delete(poolApplicantUriRegExp)
          .reply(responseStatusCode);
      };

      beforeEach(() => {
        setupResponse();
      });

      it('should have no response', async () => {
        const result = await idvClient.removeApplicantFromPool(
          POOL_ID,
          APPLICANT_ID,
        );
        expect(result).toBeUndefined();
      });
    });
  },
);
