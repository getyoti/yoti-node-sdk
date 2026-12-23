import { describe, expect, it } from 'vitest';
import ApplicantFaceBuilder from '../../../../src/idv_service/applicant/create/applicant.face.builder.js';
import ApplicantFace from '../../../../src/idv_service/applicant/create/applicant.face.js';
import ApplicantFaceSource from '../../../../src/idv_service/applicant/create/applicant.face.source.js';

describe('ApplicantFaceBuilder', () => {
  it('should build ApplicantFace with string data', () => {
    const dataString = 'applicant_face';

    const expectedJson = JSON.stringify({
      data: dataString,
    });

    const applicantFace = new ApplicantFaceBuilder()
      .withData(dataString)
      .build();

    expect(applicantFace).toBeInstanceOf(ApplicantFace);
    expect(JSON.stringify(applicantFace)).toBe(expectedJson);
  });

  it('should build ApplicantFace with ApplicantFaceSource', () => {
    const sessionId = 'some-session';
    const mediaId = 'some-media';
    const applicantFaceSource = new ApplicantFaceSource(sessionId, mediaId);

    const expectedJson = JSON.stringify({
      source: applicantFaceSource,
    });

    const applicantFace = new ApplicantFaceBuilder()
      .withApplicantFaceSource(applicantFaceSource)
      .build();

    expect(applicantFace).toBeInstanceOf(ApplicantFace);
    expect(JSON.stringify(applicantFace)).toBe(expectedJson);
  });
});
