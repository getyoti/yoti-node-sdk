import { afterEach, describe, expect, it, vi } from 'vitest';
import ApplicationContent from '../../../src/digital_identity_service/receipts/application.content.js';
import {
  buildApplicationContentFromEncryptedContent,
  buildUserContentFromEncryptedContent,
} from '../../../src/digital_identity_service/receipts/content.factory.js';
import * as DecryptionUtils from '../../../src/digital_identity_service/receipts/decryption.utils.js';
import UserContent from '../../../src/digital_identity_service/receipts/user.content.js';
import Types from '../../../src/proto/types.js';
import { AttributeListConverter } from '../../../src/yoti_common/converters/attribute.list.converter.js';
import ExtraDataConverter from '../../../src/yoti_common/converters/extra.data.converter.js';

vi.mock('../../../src/digital_identity_service/receipts/decryption.utils');
vi.mock('../../../src/digital_identity_service/receipts/application.content');
vi.mock('../../../src/digital_identity_service/receipts/user.content');
describe('Content factory', () => {
  afterEach(() => {
    vi.resetAllMocks();
  });
  describe('#buildUserContentFromEncryptedContent', () => {
    it('should return the sessionId value after calling the common decryption methods', () => {
      DecryptionUtils.decryptReceiptContent.mockImplementation(
        (content) => `decrypted-${content}`,
      );

      const decodeAttributeListSpy = vi.spyOn(Types.AttributeList, 'decode');
      decodeAttributeListSpy.mockReturnValueOnce({
        attributes: 'decoded-attributes',
      });

      const convertAttributeListSpy = vi.spyOn(
        AttributeListConverter,
        'convertAttributeList',
      );
      const mockConvertedAttributesList = [];
      convertAttributeListSpy.mockReturnValueOnce(mockConvertedAttributesList);

      const convertExtraDataSpy = vi.spyOn(
        ExtraDataConverter,
        'convertExtraData',
      );
      const mockConvertedExtraDataList = [];
      convertExtraDataSpy.mockReturnValueOnce(mockConvertedExtraDataList);

      const mockContent = {
        profile: 'some-profile',
        extraData: 'some-extra-data',
      };
      const mockReceiptKey = 'some-receipt-key';

      const result = buildUserContentFromEncryptedContent(
        mockContent,
        mockReceiptKey,
      );
      expect(result).toBeInstanceOf(UserContent);
      expect(UserContent).toHaveBeenCalledTimes(1);
      expect(UserContent).toHaveBeenCalledWith(
        mockConvertedAttributesList,
        mockConvertedExtraDataList,
      );

      expect(DecryptionUtils.decryptReceiptContent).toHaveBeenCalledTimes(2);
      expect(DecryptionUtils.decryptReceiptContent).toHaveBeenCalledWith(
        mockContent.profile,
        mockReceiptKey,
      );
      expect(DecryptionUtils.decryptReceiptContent).toHaveBeenCalledWith(
        mockContent.extraData,
        mockReceiptKey,
      );

      expect(decodeAttributeListSpy).toHaveBeenCalledTimes(1);
      expect(decodeAttributeListSpy).toHaveBeenCalledWith(
        `decrypted-${mockContent.profile}`,
      );
      expect(convertAttributeListSpy).toHaveBeenCalledWith(
        'decoded-attributes',
      );
      expect(convertExtraDataSpy).toHaveBeenCalledWith(
        `decrypted-${mockContent.extraData}`,
      );
    });
  });
  describe('#buildApplicationContentFromEncryptedContent', () => {
    it('should return the sessionId value after calling the common decryption methods', () => {
      DecryptionUtils.decryptReceiptContent.mockImplementation(
        (content) => `decrypted-${content}`,
      );

      const decodeAttributeListSpy = vi.spyOn(Types.AttributeList, 'decode');
      decodeAttributeListSpy.mockReturnValueOnce({
        attributes: 'decoded-attributes',
      });

      const convertAttributeListSpy = vi.spyOn(
        AttributeListConverter,
        'convertAttributeList',
      );
      const mockConvertedAttributesList = [];
      convertAttributeListSpy.mockReturnValueOnce(mockConvertedAttributesList);

      const convertExtraDataSpy = vi.spyOn(
        ExtraDataConverter,
        'convertExtraData',
      );
      const mockConvertedExtraDataList = [];
      convertExtraDataSpy.mockReturnValueOnce(mockConvertedExtraDataList);

      const mockContent = {
        profile: 'some-profile',
        extraData: 'some-extra-data',
      };
      const mockReceiptKey = 'some-receipt-key';

      const result = buildApplicationContentFromEncryptedContent(
        mockContent,
        mockReceiptKey,
      );
      expect(result).toBeInstanceOf(ApplicationContent);
      expect(ApplicationContent).toHaveBeenCalledTimes(1);
      expect(ApplicationContent).toHaveBeenCalledWith(
        mockConvertedAttributesList,
        mockConvertedExtraDataList,
      );

      expect(DecryptionUtils.decryptReceiptContent).toHaveBeenCalledTimes(2);
      expect(DecryptionUtils.decryptReceiptContent).toHaveBeenCalledWith(
        mockContent.profile,
        mockReceiptKey,
      );
      expect(DecryptionUtils.decryptReceiptContent).toHaveBeenCalledWith(
        mockContent.extraData,
        mockReceiptKey,
      );

      expect(decodeAttributeListSpy).toHaveBeenCalledTimes(1);
      expect(decodeAttributeListSpy).toHaveBeenCalledWith(
        `decrypted-${mockContent.profile}`,
      );
      expect(convertAttributeListSpy).toHaveBeenCalledWith(
        'decoded-attributes',
      );
      expect(convertExtraDataSpy).toHaveBeenCalledWith(
        `decrypted-${mockContent.extraData}`,
      );
    });
  });
});
