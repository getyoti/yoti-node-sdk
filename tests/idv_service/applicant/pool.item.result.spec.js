import { describe, expect, it } from 'vitest';
import PoolItemResult from '../../../src/idv_service/applicant/pool.item.result.js';

describe('PoolItemResult', () => {
  it('should parse response and instantiate', () => {
    const response = {
      id: 'pool-id',
      label: 'pool-label',
    };
    const poolItemResult = new PoolItemResult(response);

    expect(poolItemResult.getId()).toBe('pool-id');
    expect(poolItemResult.getLabel()).toBe('pool-label');
  });
});
