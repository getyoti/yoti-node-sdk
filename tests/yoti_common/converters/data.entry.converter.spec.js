import { describe, expect, it } from 'vitest';
import { Types } from '../../../src/proto/index.js';
import DataEntryConverter from '../../../src/yoti_common/converters/data.entry.converter.js';

describe('DataEntryConverter', () => {
  describe('#convertValue', () => {
    it('should return undefined if no value supplied', () => {
      const dataEntryProto = Types.DataEntry.encode({
        type: 6,
      }).finish;

      const dataEntry = DataEntryConverter.convertValue(
        dataEntryProto.type,
        dataEntryProto.value,
      );

      expect(dataEntry).toBe(undefined);
    });

    it('should return undefined if unknown type', () => {
      const dataEntry = DataEntryConverter.convertValue(-1, 'someValue');

      expect(dataEntry).toBe(undefined);
    });
  });
});
