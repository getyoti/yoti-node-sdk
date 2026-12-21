import { beforeEach, describe, expect, it } from 'vitest';
import DocumentFieldsResponse from '../../../../src/idv_service/session/retrieve/document.fields.response.js';
import FileResponse from '../../../../src/idv_service/session/retrieve/file.response.js';
import PageResponse from '../../../../src/idv_service/session/retrieve/page.response.js';
import SupplementaryDocumentResourceResponse from '../../../../src/idv_service/session/retrieve/supplementary.document.resource.response.js';
import SupplementaryDocumentTextExtractionTaskResponse from '../../../../src/idv_service/session/retrieve/supplementary.document.text.extraction.task.response.js';
import TaskResponse from '../../../../src/idv_service/session/retrieve/task.response.js';

describe('SupplementaryDocumentResourceResponse', () => {
  let documentResourceResponse;

  beforeEach(() => {
    documentResourceResponse = new SupplementaryDocumentResourceResponse({
      document_type: 'some-type',
      issuing_country: 'some-country',
      pages: [
        {
          someDetail: 'some-value',
        },
      ],
      file: {},
      document_fields: {},
      tasks: [
        {
          type: 'SUPPLEMENTARY_DOCUMENT_TEXT_DATA_EXTRACTION',
        },
        {
          type: 'SOME_UNKNOWN_TYPE',
        },
      ],
    });
  });

  describe('#getDocumentType', () => {
    it('should return document type', () => {
      expect(documentResourceResponse.getDocumentType()).toBe('some-type');
    });
  });

  describe('#getIssuingCountry', () => {
    it('should return issuing country', () => {
      expect(documentResourceResponse.getIssuingCountry()).toBe('some-country');
    });
  });

  describe('#getPages', () => {
    it('should return array of page info', () => {
      const pages = documentResourceResponse.getPages();
      expect(pages).toHaveLength(1);
      expect(pages[0]).toBeInstanceOf(PageResponse);
    });
  });

  describe('#getDocumentFields', () => {
    it('should return document fields', () => {
      const fields = documentResourceResponse.getDocumentFields();
      expect(fields).toBeInstanceOf(DocumentFieldsResponse);
    });
  });

  describe('#getTasks', () => {
    it('should return a list of TaskResponse', () => {
      const tasks = documentResourceResponse.getTasks();
      tasks.forEach((task) => {
        expect(task).toBeInstanceOf(TaskResponse);
      });
    });
  });

  describe('#getTextExtractionTasks', () => {
    it('should return a list of SupplementaryDocumentTextExtractionTaskResponse', () => {
      const tasks = documentResourceResponse.getTextExtractionTasks();
      tasks.forEach((task) => {
        expect(task).toBeInstanceOf(
          SupplementaryDocumentTextExtractionTaskResponse,
        );
      });
    });
  });

  describe('#getDocumentFile', () => {
    it('should return a FileResponse', () => {
      const file = documentResourceResponse.getDocumentFile();
      expect(file).toBeInstanceOf(FileResponse);
    });
  });
});
