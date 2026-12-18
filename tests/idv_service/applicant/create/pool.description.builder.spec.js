import { describe, expect, it } from 'vitest';
import PoolDescriptionBuilder from '../../../../src/idv_service/applicant/create/pool.description.builder.js';
import PoolDescription from '../../../../src/idv_service/applicant/create/pool.description.js';

describe('PoolDescriptionBuilder', () => {
  it('should build PoolDescription with label', () => {
    const label = 'some label';

    const expectedJson = JSON.stringify({
      label,
    });

    const poolDescription = new PoolDescriptionBuilder()
      .withLabel(label)
      .build();

    expect(poolDescription).toBeInstanceOf(PoolDescription);
    expect(JSON.stringify(poolDescription)).toBe(expectedJson);
  });
});
