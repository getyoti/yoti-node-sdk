import { describe, expect, it } from 'vitest';
import RequestedTask from '../../../../../src/idv_service/session/create/task/requested.task.js';

describe('RequestedTask', () => {
  it('should throw exception when instantiated directly', () => {
    expect(() => new RequestedTask({})).toThrow(
      new TypeError('RequestedTask cannot be instantiated'),
    );
  });
});
