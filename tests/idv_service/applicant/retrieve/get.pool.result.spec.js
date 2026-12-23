import { describe, expect, it } from 'vitest';
import GetPoolResult from '../../../../src/idv_service/applicant/retrieve/get.pool.result.js';

describe('GetPoolResult', () => {
  it('should parse response and instantiate', () => {
    const response = {
      label: 'pool-label',
      applicants: ['applicant-id'],
    };

    const getPoolResult = new GetPoolResult(response);

    expect(getPoolResult.getLabel()).toBe('pool-label');
    expect(getPoolResult.getApplicants()).toEqual(['applicant-id']);
  });
});
