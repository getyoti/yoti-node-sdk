import ConstraintsBuilder from '../../../src/digital_identity_service/policy/constraints.builder.js';
import Constraints from '../../../src/digital_identity_service/policy/constraints.js';
import SourceConstraintBuilder from '../../../src/digital_identity_service/policy/source.constraint.builder.js';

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
