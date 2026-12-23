import { describe, expect, it } from 'vitest';
import ApplicantFace from '../../../../src/idv_service/applicant/create/applicant.face.js';
import ApplicantPayloadBuilder from '../../../../src/idv_service/applicant/create/applicant.payload.builder.js';
import ApplicantPayload from '../../../../src/idv_service/applicant/create/applicant.payload.js';

describe('ApplicantPayloadBuilder', () => {
  it('should build ApplicantPayload with an ApplicantFace', () => {
    const applicantFaceAsString = 'applicant_face';
    const applicantFace = new ApplicantFace(applicantFaceAsString);

    const expectedJson = JSON.stringify({
      face: applicantFace,
    });

    const applicantPayload = new ApplicantPayloadBuilder()
      .withApplicantFace(applicantFace)
      .build();

    expect(applicantPayload).toBeInstanceOf(ApplicantPayload);
    expect(JSON.stringify(applicantPayload)).toBe(expectedJson);
  });
});
