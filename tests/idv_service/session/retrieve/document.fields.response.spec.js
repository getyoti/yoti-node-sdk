import { beforeEach, describe, expect, it } from 'vitest';
import DocumentFieldsResponse from '../../../../src/idv_service/session/retrieve/document.fields.response.js';
import MediaResponse from '../../../../src/idv_service/session/retrieve/media.response.js';

describe('DocumentFieldsResponse', () => {
  let documentFieldsResponse;

  beforeEach(() => {
    documentFieldsResponse = new DocumentFieldsResponse({
      media: {},
    });
  });

  describe('#getMedia', () => {
    it('should return media', () => {
      expect(documentFieldsResponse.getMedia()).toBeInstanceOf(MediaResponse);
    });
  });
});
