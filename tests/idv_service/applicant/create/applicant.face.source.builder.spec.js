import { describe, expect, it } from 'vitest';
import ApplicantFaceSourceBuilder from '../../../../src/idv_service/applicant/create/applicant.face.source.builder.js';
import ApplicantFaceSource from '../../../../src/idv_service/applicant/create/applicant.face.source.js';

describe('ApplicantFaceSourceBuilder', () => {
  it('should build ApplicantFaceSource with sessionId and mediaId', () => {
    const sessionId = 'some-session';
    const mediaId = 'some-media';

    const expectedJson = JSON.stringify({
      session_id: sessionId,
      media_id: mediaId,
    });

    const applicantFaceSource = new ApplicantFaceSourceBuilder()
      .withSessionId(sessionId)
      .withMediaId(mediaId)
      .build();

    expect(applicantFaceSource).toBeInstanceOf(ApplicantFaceSource);
    expect(JSON.stringify(applicantFaceSource)).toBe(expectedJson);
  });
});
