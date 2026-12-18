import { describe, expect, it } from 'vitest';
import YotiDate from '../../../../src/data_type/date.js';
import CreateApplicantResult from '../../../../src/idv_service/applicant/create/create.applicant.result.js';

describe('CreateApplicantResult', () => {
  it('should parse response and instantiate', () => {
    const response = {
      id: 'applicant-id',
      created_at: '2026-10-16T12:00:00.000Z',
      last_updated: '2026-11-18T20:00:00.000Z',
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
  });
});
