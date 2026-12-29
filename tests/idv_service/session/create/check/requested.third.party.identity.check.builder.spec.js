import { describe, expect, it } from 'vitest';
import { RequestedThirdPartyIdentityCheckBuilder } from '../../../../../index.js';

describe('RequestedThirdPartyIdentityCheckBuilder', () => {
  it('should build RequestedThirdPartyIdentityCheck', () => {
    const expectedJson = JSON.stringify({
      type: 'THIRD_PARTY_IDENTITY',
      config: {},
    });

    const check = new RequestedThirdPartyIdentityCheckBuilder().build();

    expect(JSON.stringify(check)).toBe(expectedJson);
  });
});
