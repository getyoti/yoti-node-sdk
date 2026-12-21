import { beforeEach, describe, expect, it } from 'vitest';
import AdvancedIdentityProfileReportResponse from '../../../../../../src/idv_service/session/retrieve/identity_profile/advanced/advanced.identity.profile.report.response.js';
import AdvancedIdentityProfileResponse from '../../../../../../src/idv_service/session/retrieve/identity_profile/advanced/advanced.identity.profile.response.js';
import IdentityProfileFailureReasonResponse from '../../../../../../src/idv_service/session/retrieve/identity_profile/identity.profile.failure.reason.response.js';
import IdentityProfileRequirementsNotMetDetailResponse from '../../../../../../src/idv_service/session/retrieve/identity_profile/identity.profile.requirements.not.met.detail.response.js';

const reportResponse = {
  compliance: [
    {
      trust_framework: 'UK_TFIDA',
      schemes_compliance: [
        {
          requirements_met: true,
          scheme: {
            type: 'DBS',
            objective: 'STANDARD',
            label: 'dbs-standard',
          },
        },
        {
          requirements_met: false,
          requirements_not_met_info: 'HORRIBLE_FAILURE',
          scheme: {
            type: 'RTW',
            label: 'some-RTW',
          },
        },
      ],
    },
    {
      trust_framework: 'YOTI_GLOBAL',
      schemes_compliance: [
        {
          requirements_met: true,
          scheme: {
            type: 'IDENTITY',
            objective: 'AL_M1',
            label: 'identity-AL-M1',
          },
        },
        {
          requirements_met: false,
          requirements_not_met_info: 'HORRIBLE_FAILURE',
          scheme: {
            type: 'IDENTITY',
            objective: 'AL_L1',
            label: 'identity-AL-L1',
          },
        },
      ],
    },
  ],
  media: {},
};

const response = {
  subject_id: 'some-subject',
  result: 'DONE',
  failure_reason: {
    reason_code: 'MANDATORY_DOCUMENT_NOT_PROVIDED',
    requirements_not_met_details: [
      {
        failure_type: 'ID_DOCUMENT_EXTRACTION',
        document_type: 'PASSPORT',
        document_country_iso_code: 'GBR',
        audit_id: 'audit-123',
        details: 'something not right',
      },
      {
        failure_type: 'ID_DOCUMENT_AUTHENTICITY',
        document_type: 'PASSPORT',
        document_country_iso_code: 'GBR',
        audit_id: 'audit-456',
        details: 'something still not right',
      },
    ],
  },
  identity_profile_report: reportResponse,
};

describe('AdvancedIdentityProfileResponse', () => {
  let advancedIdentityProfileResponse;

  beforeEach(() => {
    advancedIdentityProfileResponse = new AdvancedIdentityProfileResponse(
      response,
    );
  });

  describe('#getSubjectId', () => {
    it('Should return ID', () => {
      expect(advancedIdentityProfileResponse.getSubjectId()).toBe(
        'some-subject',
      );
    });

    describe('with a non existing "subject_id"', () => {
      it('should still parse the response and return empty string for #getSubjectId', () => {
        const responseWithoutSubjectId = { ...response };
        // biome-ignore lint/performance/noDelete: for the test
        delete responseWithoutSubjectId.subject_id;

        advancedIdentityProfileResponse = new AdvancedIdentityProfileResponse(
          responseWithoutSubjectId,
        );
        expect(advancedIdentityProfileResponse.getSubjectId()).toBe('');
      });
    });
  });

  describe('#getResult', () => {
    it('Should return result string', () => {
      expect(advancedIdentityProfileResponse.getResult()).toBe('DONE');
    });
  });

  describe('#getFailureReason', () => {
    it('Should return failureReason object', () => {
      const failureReason = advancedIdentityProfileResponse.getFailureReason();
      expect(failureReason).toBeInstanceOf(
        IdentityProfileFailureReasonResponse,
      );

      expect(failureReason.getReasonCode()).toBe(
        'MANDATORY_DOCUMENT_NOT_PROVIDED',
      );
      expect(failureReason.getRequirementsNotMetDetails()).toHaveLength(2);
      const [firstDetail, secondDetail] =
        failureReason.getRequirementsNotMetDetails();
      expect(firstDetail).toBeInstanceOf(
        IdentityProfileRequirementsNotMetDetailResponse,
      );
      expect(firstDetail).toEqual(
        expect.objectContaining({
          failureType: 'ID_DOCUMENT_EXTRACTION',
          documentType: 'PASSPORT',
          documentCountryIsoCode: 'GBR',
          auditId: 'audit-123',
          details: 'something not right',
        }),
      );
      expect(firstDetail).toBeInstanceOf(
        IdentityProfileRequirementsNotMetDetailResponse,
      );
      expect(secondDetail).toEqual(
        expect.objectContaining({
          failureType: 'ID_DOCUMENT_AUTHENTICITY',
          documentType: 'PASSPORT',
          documentCountryIsoCode: 'GBR',
          auditId: 'audit-456',
          details: 'something still not right',
        }),
      );
    });
  });

  describe('#getIdentityProfileReport', () => {
    it('Should return instance of IdentityProfileReport', () => {
      const report = advancedIdentityProfileResponse.getIdentityProfileReport();
      expect(report).toBeInstanceOf(AdvancedIdentityProfileReportResponse);
      expect(report.getCompliance()).toHaveLength(2);
    });
  });
});
