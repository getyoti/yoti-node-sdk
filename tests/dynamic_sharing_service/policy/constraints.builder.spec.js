import { describe, expect, it } from 'vitest';
import { ConstraintsBuilder, SourceConstraintBuilder } from '../../../index.js';
import Constraints from '../../../src/dynamic_sharing_service/policy/constraints.js';

describe('ConstraintsBuilder', () => {
  it('should build a constraint', () => {
    const sourceConstraint = new SourceConstraintBuilder()
      .withPassport()
      .build();

    const constraints = new ConstraintsBuilder()
      .withSourceConstraint(sourceConstraint)
      .build();

    expect(constraints).toBeInstanceOf(Constraints);

    const expectedJson = JSON.stringify([
      {
        type: 'SOURCE',
        preferred_sources: {
          anchors: [
            {
              name: 'PASSPORT',
              sub_type: '',
            },
          ],
          soft_preference: false,
        },
      },
    ]);

    expect(JSON.stringify(constraints)).toBe(expectedJson);
  });
});
