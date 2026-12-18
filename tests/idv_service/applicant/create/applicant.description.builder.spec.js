import { describe, expect, it } from 'vitest';
import ApplicantDescriptionBuilder from '../../../../src/idv_service/applicant/create/applicant.description.builder.js';
import ApplicantDescription from '../../../../src/idv_service/applicant/create/applicant.description.js';
import ApplicantFace from '../../../../src/idv_service/applicant/create/applicant.face.js';

describe('ApplicantDescriptionBuilder', () => {
  it('should build ApplicantDescription with an ApplicantFace', () => {
    const applicantFaceAsString = 'applicant_face';
    const applicantFace = new ApplicantFace(applicantFaceAsString);

    const expectedJson = JSON.stringify({
      face: applicantFace,
    });

    const applicantDescription = new ApplicantDescriptionBuilder()
      .withApplicantFace(applicantFace)
      .build();

    expect(applicantDescription).toBeInstanceOf(ApplicantDescription);
    expect(JSON.stringify(applicantDescription)).toBe(expectedJson);
  });
});
