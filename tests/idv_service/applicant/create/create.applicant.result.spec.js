import { describe, expect, it } from 'vitest';
import YotiDate from '../../../../src/data_type/date.js';
import ApplicantFacesResult from '../../../../src/idv_service/applicant/applicant.faces.result.js';
import CreateApplicantResult from '../../../../src/idv_service/applicant/create/create.applicant.result.js';
import PoolItemResult from '../../../../src/idv_service/applicant/pool.item.result.js';

describe('CreateApplicantResult', () => {
  it('should parse response and instantiate', () => {
    const response = {
      id: 'applicant-id',
      created_at: '2026-10-16T12:00:00.000Z',
      last_updated: '2026-11-18T20:00:00.000Z',
      faces: {
        archetype_face: 'initial-face-id',
        faces: [],
      },
      pools: [
        { id: 'pool-1', label: 'Pool 1' },
        { id: 'pool-2', label: 'Pool 2' },
      ],
    };

    const createApplicantResult = new CreateApplicantResult(response);

    expect(createApplicantResult.getId()).toBe('applicant-id');
    expect(createApplicantResult.getCreatedAt()).toBeInstanceOf(YotiDate);
    expect(createApplicantResult.getCreatedAt().toISOString()).toBe(
      '2026-10-16T12:00:00.000Z',
    );

    expect(createApplicantResult.getLastUpdated()).toBeInstanceOf(YotiDate);
    expect(createApplicantResult.getLastUpdated().toISOString()).toBe(
      '2026-11-18T20:00:00.000Z',
    );

    expect(createApplicantResult.getFaces()).toBeInstanceOf(
      ApplicantFacesResult,
    );
    expect(createApplicantResult.getFaces().getArchetypeFace()).toBe(
      'initial-face-id',
    );
    expect(createApplicantResult.getFaces().getFaces()).toStrictEqual([]);

    expect(createApplicantResult.getPools()).toHaveLength(2);
    expect(createApplicantResult.getPools()[0]).toBeInstanceOf(PoolItemResult);
    expect(createApplicantResult.getPools()[0].getId()).toBe('pool-1');
    expect(createApplicantResult.getPools()[0].getLabel()).toBe('Pool 1');
    expect(createApplicantResult.getPools()[1]).toBeInstanceOf(PoolItemResult);
    expect(createApplicantResult.getPools()[1].getId()).toBe('pool-2');
    expect(createApplicantResult.getPools()[1].getLabel()).toBe('Pool 2');
  });
});
