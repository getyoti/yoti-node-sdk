import { beforeEach, describe, expect, it } from 'vitest';
import ExpandedDocumentFieldsResponse from '../../../../src/idv_service/session/retrieve/expanded.document.fields.response.js';
import MediaResponse from '../../../../src/idv_service/session/retrieve/media.response.js';

describe('ExpandedDocumentFieldsResponse', () => {
  let expandedDocumentFields;

  describe('with media', () => {
    beforeEach(() => {
      expandedDocumentFields = new ExpandedDocumentFieldsResponse({
        media: {},
      });
    });

    describe('#getMedia', () => {
      it('should return media', () => {
        expect(expandedDocumentFields.getMedia()).toBeInstanceOf(MediaResponse);
      });
    });
  });

  describe('without media', () => {
    beforeEach(() => {
      expandedDocumentFields = new ExpandedDocumentFieldsResponse({});
    });

    describe('#getMedia', () => {
      it('should return undefined', () => {
        expect(expandedDocumentFields.getMedia()).toBeUndefined();
      });
    });
  });
});
