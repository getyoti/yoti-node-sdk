import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ExtensionBuilder from '../../../src/digital_identity_service/extension/extension.builder.js';
import Extension from '../../../src/digital_identity_service/extension/extension.js';

describe('ExtensionBuilder', () => {
  it('should build an extension', () => {
    const extension = new ExtensionBuilder()
      .withType('test type')
      .withContent('test content')
      .build();

    expect(extension).toBeInstanceOf(Extension);
    expect(extension.getType()).toBe('test type');
    expect(extension.getContent()).toBe('test content');

    const expectedJson = JSON.stringify({
      type: 'test type',
      content: 'test content',
    });
    expect(JSON.stringify(extension)).toBe(expectedJson);
  });
});
