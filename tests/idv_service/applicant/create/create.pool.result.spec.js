import { describe, expect, it } from 'vitest';
import CreatePoolResult from '../../../../src/idv_service/applicant/create/create.pool.result.js';

describe('CreatePoolResult', () => {
  it('should parse response and instantiate', () => {
    const response = {
      id: 'pool-id',
      label: 'pool-label',
    };

    const createPoolResult = new CreatePoolResult(response);

    expect(createPoolResult.getId()).toBe('pool-id');
    expect(createPoolResult.getLabel()).toBe('pool-label');
  });
});
