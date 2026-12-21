import { describe, expect, it } from 'vitest';
import CreateFaceCaptureResourcePayloadBuilder from '../../../../../src/idv_service/session/create/face_capture/create.face.capture.resource.payload.builder.js';

const REQUIREMENT_ID = 'x-abc-123';

describe('CreateFaceCaptureResourcePayload', () => {
  it('should throw an TypeError when the requirementId parameter is not set', () => {
    expect(() => {
      const _payload = new CreateFaceCaptureResourcePayloadBuilder().build();
    }).toThrow(TypeError);
  });

  it('should throw an TypeError when the requirementId parameter is not a string', () => {
    expect(() => {
      const _payload = new CreateFaceCaptureResourcePayloadBuilder()
        .withRequirementId(123)
        .build();
    }).toThrow(TypeError);
  });

  it('should serialize to JSON without optional parameters', () => {
    const payload = new CreateFaceCaptureResourcePayloadBuilder()
      .withRequirementId(REQUIREMENT_ID)
      .build();

    const expectedJson = JSON.stringify({
      requirement_id: REQUIREMENT_ID,
    });

    expect(JSON.stringify(payload)).toBe(expectedJson);
  });
});
