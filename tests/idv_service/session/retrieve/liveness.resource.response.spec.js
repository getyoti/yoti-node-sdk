import { beforeEach, describe, expect, it } from 'vitest';
import LivenessResourceResponse from '../../../../src/idv_service/session/retrieve/liveness.resource.response.js';
import TaskResponse from '../../../../src/idv_service/session/retrieve/task.response.js';
import TextExtractionTaskResponse from '../../../../src/idv_service/session/retrieve/text.extraction.task.response.js';

describe('LivenessResourceResponse', () => {
  let resourceResponse;

  beforeEach(() => {
    resourceResponse = new LivenessResourceResponse({
      liveness_type: 'some-liveness-type',
      id: 'some-id',
      tasks: [
        {
          type: 'ID_DOCUMENT_TEXT_DATA_EXTRACTION',
        },
        {
          type: 'SOME_UNKNOWN_TYPE',
        },
      ],
    });
  });

  describe('#getId', () => {
    it('should return ID', () => {
      expect(resourceResponse.getId()).toBe('some-id');
    });
  });

  describe('#getType', () => {
    it('should return type', () => {
      expect(resourceResponse.getLivenessType()).toBe('some-liveness-type');
    });
  });

  describe('#getTasks', () => {
    it('should return a list of tasks', () => {
      const tasks = resourceResponse.getTasks();

      expect(tasks).toHaveLength(2);

      tasks.forEach((task) => {
        expect(task).toBeInstanceOf(TaskResponse);
      });

      expect(tasks[0]).toBeInstanceOf(TextExtractionTaskResponse);
    });
  });
});
