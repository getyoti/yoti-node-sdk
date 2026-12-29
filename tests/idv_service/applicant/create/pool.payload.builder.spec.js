import { describe, expect, it } from 'vitest';
import PoolPayloadBuilder from '../../../../src/idv_service/applicant/create/pool.payload.builder.js';
import PoolPayload from '../../../../src/idv_service/applicant/create/pool.payload.js';

describe('PoolPayloadBuilder', () => {
  it('should build PoolPayload with label', () => {
    const label = 'some label';

    const expectedJson = JSON.stringify({
      label,
    });

    const poolPayload = new PoolPayloadBuilder().withLabel(label).build();

    expect(poolPayload).toBeInstanceOf(PoolPayload);
    expect(JSON.stringify(poolPayload)).toBe(expectedJson);
  });
});
