import { describe, expect, it } from 'vitest';
import ApplicantFacesResult from '../../../src/idv_service/applicant/applicant.faces.result.js';

describe('ApplicantFacesResult', () => {
  it('should parse response and instantiate', () => {
    const response = {
      archetype_face: 'archetype-face-id',
      faces: ['face-1', 'face-2'],
    };

    const applicantFacesResult = new ApplicantFacesResult(response);

    expect(applicantFacesResult.getArchetypeFace()).toBe('archetype-face-id');
    expect(applicantFacesResult.getFaces()).toStrictEqual(['face-1', 'face-2']);
  });
});
