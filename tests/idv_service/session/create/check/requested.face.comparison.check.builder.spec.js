import { describe, expect, it } from 'vitest';
import { RequestedFaceComparisonCheckBuilder } from '../../../../../src/idv_service/index.js';

describe('RequestedFaceComparisonCheckBuilder', () => {
  it('should build RequestedFaceComparisonCheck with manual check never', () => {
    const expectedJson = JSON.stringify({
      type: 'FACE_COMPARISON',
      config: {
        manual_check: 'NEVER',
      },
    });

    const check = new RequestedFaceComparisonCheckBuilder()
      .withManualCheckNever()
      .build();

    expect(JSON.stringify(check)).toBe(expectedJson);
  });
});
