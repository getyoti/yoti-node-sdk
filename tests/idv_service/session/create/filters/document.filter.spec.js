import { describe, expect, it } from 'vitest';
import DocumentFilter from '../../../../../src/idv_service/session/create/filters/document.filter.js';

describe('DocumentFilter', () => {
  it('cannot be instantiated', () => {
    expect(() => new DocumentFilter()).toThrow(
      new TypeError('DocumentFilter cannot be instantiated'),
    );
  });
});
