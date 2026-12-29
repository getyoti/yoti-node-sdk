import { beforeEach, describe, expect, it } from 'vitest';
import DocumentIdPhotoResponse from '../../../../src/idv_service/session/retrieve/document.id.photo.response.js';
import MediaResponse from '../../../../src/idv_service/session/retrieve/media.response.js';

describe('DocumentIdPhotoResponse', () => {
  let documentIdPhotoResponse;

  describe('with media', () => {
    beforeEach(() => {
      documentIdPhotoResponse = new DocumentIdPhotoResponse({
        media: {},
      });
    });

    describe('#getMedia', () => {
      it('should return media', () => {
        expect(documentIdPhotoResponse.getMedia()).toBeInstanceOf(
          MediaResponse,
        );
      });
    });
  });

  describe('without media', () => {
    beforeEach(() => {
      documentIdPhotoResponse = new DocumentIdPhotoResponse({});
    });

    describe('#getMedia', () => {
      it('should return undefined', () => {
        expect(documentIdPhotoResponse.getMedia()).toBeUndefined();
      });
    });
  });
});
