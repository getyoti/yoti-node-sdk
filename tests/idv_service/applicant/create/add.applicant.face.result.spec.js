import { describe, expect, it } from 'vitest';
import AddApplicantFaceResult from '../../../../src/idv_service/applicant/create/add.applicant.face.result.js';

describe('AddApplicantFaceResult', () => {
  it('should parse response and instantiate', () => {
    const response = {
      id: 'applicant-face-id',
    };

    const addApplicantFaceResult = new AddApplicantFaceResult(response);

    expect(addApplicantFaceResult.getId()).toBe('applicant-face-id');
  });
});
