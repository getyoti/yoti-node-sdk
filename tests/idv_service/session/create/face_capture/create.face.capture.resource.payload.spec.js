import { describe, expect, it } from 'vitest';
import CreateFaceCaptureResourcePayload from '../../../../../src/idv_service/session/create/face_capture/create.face.capture.resource.payload.js';

const REQUIREMENT_ID = 'x-abc-123';

describe('CreateFaceCaptureResourcePayload', () => {
  it('should throw an TypeError when the requirementId parameter is not defined', () => {
    expect(() => {
      const _payload = new CreateFaceCaptureResourcePayload();
    }).toThrow(TypeError);
  });

  it('should throw an TypeError when the requirementId parameter is not a string', () => {
    expect(() => {
      const _payload = new CreateFaceCaptureResourcePayload(123);
    }).toThrow(TypeError);
  });

  it('should serialize to JSON without optional parameters', () => {
    const payload = new CreateFaceCaptureResourcePayload(REQUIREMENT_ID);

    const expectedJson = JSON.stringify({
      requirement_id: REQUIREMENT_ID,
    });

    expect(JSON.stringify(payload)).toBe(expectedJson);
  });
});
