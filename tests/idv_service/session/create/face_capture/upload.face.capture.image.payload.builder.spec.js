import { describe, expect, it } from 'vitest';
import UploadFaceCaptureImagePayloadBuilder from '../../../../../src/idv_service/session/create/face_capture/upload.face.capture.image.payload.builder.js';
import UploadFaceCaptureImagePayload from '../../../../../src/idv_service/session/create/face_capture/upload.face.capture.image.payload.js';

const IMAGE_CONTENTS = Buffer.from('this would be an image', 'utf-8');

describe('CreateFaceCaptureResourcePayload', () => {
  it('should throw an TypeError when calling withImageContents with a parameter that is not a buffer', () => {
    expect(() => {
      const _payload = new UploadFaceCaptureImagePayloadBuilder()
        .withImageContents([1, 2, 3])
        .forJpegImage()
        .build();
    }).toThrow(TypeError);
  });

  it('should return the content type and content of the image', () => {
    const payload = new UploadFaceCaptureImagePayloadBuilder()
      .forPngImage()
      .withImageContents(IMAGE_CONTENTS)
      .build();

    const expectedFormDataFields = [
      {
        name: 'binary-content',
        value: payload.getImageContents(),
        options: {
          filename: 'face-capture-image',
          contentType: payload.getImageContentType(),
        },
      },
    ];

    expect(payload).toBeInstanceOf(UploadFaceCaptureImagePayload);
    expect(payload.getImageContentType()).toBe('image/png');
    expect(payload.getImageContents()).toBe(IMAGE_CONTENTS);
    expect(payload.getFormDataFields()).toEqual(expectedFormDataFields);
  });
});
