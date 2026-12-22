import { describe, expect, it } from 'vitest';
import ApplicantFacesResult from '../../../../src/idv_service/applicant/applicant.faces.result.js';
import PoolItemResult from '../../../../src/idv_service/applicant/pool.item.result.js';
import GetApplicantResult from '../../../../src/idv_service/applicant/retrieve/get.applicant.result.js';

describe('GetApplicantResult', () => {
  it('should parse response and instantiate', () => {
    const response = {
      id: 'applicant-id',
      faces: {
        archetype_face: 'archetype-face-id',
        faces: [],
      },
      pools: [
        { id: 'pool-1', label: 'Pool 1' },
        { id: 'pool-2', label: 'Pool 2' },
      ],
    };

    const getApplicantResult = new GetApplicantResult(response);

    expect(getApplicantResult.getId()).toBe('applicant-id');

    expect(getApplicantResult.getFaces()).toBeInstanceOf(ApplicantFacesResult);
    expect(getApplicantResult.getFaces().getArchetypeFace()).toBe(
      'archetype-face-id',
    );
    expect(getApplicantResult.getFaces().getFaces()).toStrictEqual([]);

    expect(getApplicantResult.getPools()).toHaveLength(2);
    expect(getApplicantResult.getPools()[0]).toBeInstanceOf(PoolItemResult);
    expect(getApplicantResult.getPools()[0].getId()).toBe('pool-1');
    expect(getApplicantResult.getPools()[0].getLabel()).toBe('Pool 1');
    expect(getApplicantResult.getPools()[1]).toBeInstanceOf(PoolItemResult);
    expect(getApplicantResult.getPools()[1].getId()).toBe('pool-2');
    expect(getApplicantResult.getPools()[1].getLabel()).toBe('Pool 2');
  });
});
