import { describe, expect, it } from 'vitest';
import GetApplicantResult from '../../../../src/idv_service/applicant/retrieve/get.applicant.result.js';

describe('GetApplicantResult', () => {
  it('should parse response and instantiate', () => {
    const response = {
      id: 'applicant-id',
      pools: ['pool-id'],
    };

    const getApplicantResult = new GetApplicantResult(response);

    expect(getApplicantResult.getId()).toBe('applicant-id');
    expect(getApplicantResult.getPools()).toEqual(['pool-id']);
  });
});
