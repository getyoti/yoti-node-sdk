import { describe, expect, it } from 'vitest';
import RequestedCheck from '../../../../../src/idv_service/session/create/check/requested.check.js';

describe('RequestedCheck', () => {
  it('should throw exception when instantiated directly', () => {
    expect(() => new RequestedCheck({})).toThrow(
      new TypeError('RequestedCheck cannot be instantiated'),
    );
  });
});
