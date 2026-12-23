import { describe, expect, it } from 'vitest';
import { RequestedFamiliarFaceSearchCheckBuilder } from '../../../../../src/idv_service/index.js';

describe('RequestedFamiliarFaceSearchCheckBuilder', () => {
  it('should build RequestedFamiliarFaceSearchCheck with approval criteria match', () => {
    const expectedJson = JSON.stringify({
      type: 'FAMILIAR_FACE_SEARCH',
      config: {
        pool_id: 'some-pool-id',
        approval_criteria: 'MATCH',
      },
    });

    const check = new RequestedFamiliarFaceSearchCheckBuilder()
      .withPoolId('some-pool-id')
      .withApprovalCriteria('MATCH')
      .build();

    expect(JSON.stringify(check)).toBe(expectedJson);
  });

  it('should build RequestedFamiliarFaceSearchCheck with approval criteria no match', () => {
    const expectedJson = JSON.stringify({
      type: 'FAMILIAR_FACE_SEARCH',
      config: {
        pool_id: 'some-pool-id',
        approval_criteria: 'NO_MATCH',
      },
    });

    const check = new RequestedFamiliarFaceSearchCheckBuilder()
      .withPoolId('some-pool-id')
      .withApprovalCriteria('NO_MATCH')
      .build();

    expect(JSON.stringify(check)).toBe(expectedJson);
  });
});
