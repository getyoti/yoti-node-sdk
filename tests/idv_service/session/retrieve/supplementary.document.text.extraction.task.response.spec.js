import { beforeEach, describe, expect, it } from 'vitest';
import GeneratedCheckResponse from '../../../../src/idv_service/session/retrieve/generated.check.response.js';
import GeneratedMedia from '../../../../src/idv_service/session/retrieve/generated.media.js';
import GeneratedSupplementaryDocumentTextDataCheckResponse from '../../../../src/idv_service/session/retrieve/generated.supplementary.document.text.data.check.response.js';
import SupplementaryDocumentTextExtractionTaskResponse from '../../../../src/idv_service/session/retrieve/supplementary.document.text.extraction.task.response.js';
import TaskResponse from '../../../../src/idv_service/session/retrieve/task.response.js';

describe('SupplementaryDocumentTextExtractionTaskResponse', () => {
  let taskResponse;

  beforeEach(() => {
    taskResponse = new SupplementaryDocumentTextExtractionTaskResponse({
      type: 'some-type',
      id: 'some-id',
      state: 'some-state',
      created: '2006-01-02T22:04:05.123Z',
      last_updated: '2006-02-02T22:04:05.123Z',
      generated_checks: [
        {
          type: 'SUPPLEMENTARY_DOCUMENT_TEXT_DATA_CHECK',
          id: 'some-id',
        },
      ],
      generated_media: [{}, {}],
    });
  });

  it('should be instance of TaskResponse', () => {
    expect(taskResponse).toBeInstanceOf(TaskResponse);
  });

  describe('#getId', () => {
    it('should return ID', () => {
      expect(taskResponse.getId()).toBe('some-id');
    });
  });

  describe('#getType', () => {
    it('should return type', () => {
      expect(taskResponse.getType()).toBe('some-type');
    });
  });

  describe('#getState', () => {
    it('should return state', () => {
      expect(taskResponse.getState()).toBe('some-state');
    });
  });

  describe('#getCreated', () => {
    it('should return created', () => {
      expect(taskResponse.getCreated().getMicrosecondTimestamp()).toBe(
        '2006-01-02T22:04:05.123000Z',
      );
    });
  });

  describe('#getLastUpdated', () => {
    it('should return last updated', () => {
      expect(taskResponse.getLastUpdated().getMicrosecondTimestamp()).toBe(
        '2006-02-02T22:04:05.123000Z',
      );
    });
  });

  describe('#getGeneratedChecks', () => {
    it('should return generated checks', () => {
      const checks = taskResponse.getGeneratedChecks();
      checks.forEach((check) => {
        expect(check).toBeInstanceOf(GeneratedCheckResponse);
      });
    });
  });

  describe('#getGeneratedTextDataChecks', () => {
    it('should return generated text data checks', () => {
      const checks = taskResponse.getGeneratedTextDataChecks();
      expect(checks).toHaveLength(1);
      checks.forEach((check) => {
        expect(check).toBeInstanceOf(
          GeneratedSupplementaryDocumentTextDataCheckResponse,
        );
      });
    });
  });

  describe('#getGeneratedMedia', () => {
    it('should return generated media', () => {
      const media = taskResponse.getGeneratedMedia();
      expect(media).toHaveLength(2);
      media.forEach((mediaItem) => {
        expect(mediaItem).toBeInstanceOf(GeneratedMedia);
      });
    });
  });
});
