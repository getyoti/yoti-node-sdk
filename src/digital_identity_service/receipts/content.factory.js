import { attributeList } from '../../proto/messages/index.js';
import { AttributeListConverter } from '../../yoti_common/converters/attribute.list.converter.js';
import ExtraDataConverter from '../../yoti_common/converters/extra.data.converter.js';
import ApplicationContent from './application.content.js';
import { decryptReceiptContent } from './decryption.utils.js';
import UserContent from './user.content.js';

/**
 *
 * @param {Object} contentData
 * @param {string} contentData.profile
 * @param {string} contentData.extraData
 * @param {Buffer} receiptContentKey
 * @returns {{extraData: (*), attributes: { [k: string]: any }[]}}
 */
function decryptAndExtractContentData(
  { profile, extraData } = { profile: '', extraData: '' },
  receiptContentKey,
) {
  const decryptedProfile = decryptReceiptContent(profile, receiptContentKey);
  const decryptedExtraData = decryptReceiptContent(
    extraData,
    receiptContentKey,
  );

  let attributes;
  let extractedExtraData;

  if (decryptedProfile) {
    const { attributes: decodedProfileAttributes } =
      attributeList.decodeAttributeList(decryptedProfile);
    attributes = AttributeListConverter.convertAttributeList(
      decodedProfileAttributes,
    );
  }

  if (decryptedExtraData) {
    extractedExtraData =
      ExtraDataConverter.convertExtraData(decryptedExtraData);
  }

  return {
    attributes,
    extraData: extractedExtraData,
  };
}

/**
 *
 * @param {{profile, extraData}} content  encrypted profile content
 * @param receiptContentKey
 * @returns {ApplicationContent}
 */
export function buildApplicationContentFromEncryptedContent(
  content = { profile: '', extraData: '' },
  receiptContentKey,
) {
  const { attributes, extraData } = decryptAndExtractContentData(
    content,
    receiptContentKey,
  );
  return new ApplicationContent(attributes, extraData);
}

/**
 *
 * @param {{profile, extraData}} content encrypted profile content
 * @param receiptContentKey
 * @returns {UserContent}
 */
export function buildUserContentFromEncryptedContent(
  content = { profile: '', extraData: '' },
  receiptContentKey,
) {
  const { attributes, extraData } = decryptAndExtractContentData(
    content,
    receiptContentKey,
  );
  return new UserContent(attributes, extraData);
}
