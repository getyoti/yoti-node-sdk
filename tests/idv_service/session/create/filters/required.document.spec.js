import { describe, expect, it } from 'vitest';
import RequiredDocument from '../../../../../src/idv_service/session/create/filters/required.document.js';

describe('RequiredDocument', () => {
  it('cannot be instantiated', () => {
    expect(() => new RequiredDocument()).toThrow(
      new TypeError('RequiredDocument cannot be instantiated'),
    );
  });
});
