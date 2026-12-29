import { Messages } from '../../proto/index.js';
import DataEntryConverter from './data.entry.converter.js';

/**
 * @typedef {import('./../../data_type/attribute.issuance.details.js').default} AttributeIssuanceDetails
 */

class ExtraDataConverter {
  /**
   * @param {Buffer} extraDataBytes
   * @returns {(AttributeIssuanceDetails|undefined)[]|undefined}
   */
  static convertExtraData(extraDataBytes) {
    let extraDataProto;
    try {
      extraDataProto = /** @type {any} */ (
        Messages.ExtraData.decodeExtraData(extraDataBytes)
      );
    } catch (err) {
      console.log(`Failed to parse extra data: ${err}`);
      return undefined;
    }

    const dataEntries = extraDataProto.list;
    return dataEntries
      .map((entry) => DataEntryConverter.convertValue(entry.type, entry.value))
      .filter((i) => i !== undefined);
  }
}

export default ExtraDataConverter;
