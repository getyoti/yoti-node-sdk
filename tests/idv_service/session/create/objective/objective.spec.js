import { describe, expect, it } from 'vitest';
import Objective from '../../../../../src/idv_service/session/create/objective/objective.js';

describe('Objective', () => {
  it('cannot be instantiated', () => {
    expect(() => new Objective()).toThrow(
      new TypeError('Objective cannot be instantiated'),
    );
  });
});
