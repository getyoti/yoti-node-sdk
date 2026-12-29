import { beforeEach, describe, expect, it } from 'vitest';
import AdvancedIdentityProfileSchemeComplianceResponse from '../../../../../../src/idv_service/session/retrieve/identity_profile/advanced/advanced.identity.profile.report.scheme.compliance.response.js';
import AdvancedIdentityProfileTrustFrameworkResponse from '../../../../../../src/idv_service/session/retrieve/identity_profile/advanced/advanced.identity.profile.trust.framework.response.js';

describe('AdvancedIdentityProfileTrustFrameworkResponse', () => {
  let advancedIdentityProfileTrustFrameworkResponse;

  beforeEach(() => {
    const response = {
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
            label: 'some-rtw',
          },
        },
      ],
    };

    advancedIdentityProfileTrustFrameworkResponse =
      new AdvancedIdentityProfileTrustFrameworkResponse(response);
  });

  describe('#getTrustFramework', () => {
    it('should return trust_framework', () => {
      const trustFramework =
        advancedIdentityProfileTrustFrameworkResponse.getTrustFramework();
      expect(trustFramework).toBe('UK_TFIDA');
    });
  });

  describe('#getSchemesCompliance', () => {
    it('should return schemes_compliance', () => {
      const schemesCompliance =
        advancedIdentityProfileTrustFrameworkResponse.getSchemesCompliance();
      expect(schemesCompliance).toHaveLength(2);
      expect(schemesCompliance[0]).toBeInstanceOf(
        AdvancedIdentityProfileSchemeComplianceResponse,
      );
      expect(schemesCompliance[0]).toEqual(
        expect.objectContaining({
          requirementsMet: true,
          scheme: {
            label: 'dbs-standard',
            objective: 'STANDARD',
            type: 'DBS',
          },
        }),
      );
      expect(schemesCompliance[1]).toBeInstanceOf(
        AdvancedIdentityProfileSchemeComplianceResponse,
      );
      expect(schemesCompliance[1]).toEqual(
        expect.objectContaining({
          requirementsMet: false,
          requirementsNotMetInfo: 'HORRIBLE_FAILURE',
          scheme: {
            type: 'RTW',
            label: 'some-rtw',
          },
        }),
      );
    });
  });
});
