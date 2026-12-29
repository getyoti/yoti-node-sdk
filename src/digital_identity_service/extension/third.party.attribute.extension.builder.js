import AttributeDefinition from '../../data_type/attribute.definition.js';
import Validation from '../../yoti_common/validation.js';
import Extension from './extension.js';
import ThirdPartyAttributeExtensionContent from './third.party.attribute.extension.content.js';

const THIRD_PARTY_ATTRIBUTE_EXTENSION_TYPE = 'THIRD_PARTY_ATTRIBUTE';

/**
 * Builds a third party attribute Extension.
 *
 * @class ThirdPartyAttributeExtensionBuilder
 */
class ThirdPartyAttributeExtensionBuilder {
  constructor() {
    /** @private */
    this.definitions = [];
  }

  withExpiryDate(expiryDate) {
    Validation.instanceOf(expiryDate, Date, 'expiryDate');
    this.expiryDate = expiryDate;
    return this;
  }

  withDefinition(definition) {
    Validation.isString(definition, 'definition');
    this.definitions.push(new AttributeDefinition(definition));
    return this;
  }

  withDefinitions(definitions) {
    Validation.hasOnlyStringValues(definitions, 'definitions');
    this.definitions = definitions.map((def) => new AttributeDefinition(def));
    return this;
  }

  build() {
    const content = new ThirdPartyAttributeExtensionContent(
      this.expiryDate,
      this.definitions,
    );
    return new Extension(THIRD_PARTY_ATTRIBUTE_EXTENSION_TYPE, content);
  }
}

export default ThirdPartyAttributeExtensionBuilder;
