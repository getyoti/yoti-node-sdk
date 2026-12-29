import { describe, expect, it } from 'vitest';
import ProfileCheckResponse from '../../../../src/idv_service/session/retrieve/profile.check.response.js';
import ThirdPartyIdentityFraud1CheckResponse from '../../../../src/idv_service/session/retrieve/third.party.identity.fraud.1.check.response.js';

describe('ThirdPartyIdentityFraud1CheckResponse', () => {
  it('is a class that extends ProfileCheckResponse', () => {
    expect(ThirdPartyIdentityFraud1CheckResponse.prototype).toBeInstanceOf(
      ProfileCheckResponse,
    );
  });
});
