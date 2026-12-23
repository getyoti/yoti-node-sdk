import IDVConstants from '../../../../idv.constants.js';
import CountryRestriction from './country.restriction.js';
import OrthogonalRestrictionsFilter from './orthogonal.restrictions.filter.js';
import TypeRestriction from './type.restriction.js';

/**
 * @typedef {import('./../allowed.provider.js').default} AllowedProvider
 */

class OrthogonalRestrictionsFilterBuilder {
  /**
   * @param {string[]} countryCodes
   *
   * @returns {this}
   */
  withWhitelistedCountries(countryCodes) {
    this.countryRestriction = new CountryRestriction(
      IDVConstants.INCLUSION_WHITELIST,
      countryCodes,
    );
    return this;
  }

  /**
   * @param {string[]} countryCodes
   *
   * @returns {this}
   */
  withBlacklistedCountries(countryCodes) {
    this.countryRestriction = new CountryRestriction(
      IDVConstants.INCLUSION_BLACKLIST,
      countryCodes,
    );
    return this;
  }

  /**
   * @param {string[]} documentTypes
   *
   * @returns {this}
   */
  withWhitelistedDocumentTypes(documentTypes) {
    this.typeRestriction = new TypeRestriction(
      IDVConstants.INCLUSION_WHITELIST,
      documentTypes,
    );
    return this;
  }

  /**
   * @param {string[]} documentTypes
   *
   * @returns {this}
   */
  withBlacklistedDocumentTypes(documentTypes) {
    this.typeRestriction = new TypeRestriction(
      IDVConstants.INCLUSION_BLACKLIST,
      documentTypes,
    );
    return this;
  }

  /**
   * @param {Boolean} allowExpiredDocuments
   *
   * @returns {this}
   */
  withAllowExpiredDocuments(allowExpiredDocuments) {
    this.allowExpiredDocuments = allowExpiredDocuments;
    return this;
  }

  /**
   * @param {Boolean} allowNonLatinDocuments
   *
   * @returns {this}
   */
  withAllowNonLatinDocuments(allowNonLatinDocuments) {
    this.allowNonLatinDocuments = allowNonLatinDocuments;
    return this;
  }

  /**
   * @param {Boolean} allowDigitalIds
   *
   * @returns {this}
   */
  withAllowDigitalIds(allowDigitalIds) {
    this.allowDigitalIds = allowDigitalIds;
    return this;
  }

  /**
   * @param {AllowedProvider[]} allowedProviders
   *
   * @returns {this}
   */
  withAllowedProviders(allowedProviders) {
    this.allowedProviders = allowedProviders;
    return this;
  }

  /**
   * @returns {OrthogonalRestrictionsFilter}
   */
  build() {
    return new OrthogonalRestrictionsFilter(
      this.countryRestriction,
      this.typeRestriction,
      this.allowExpiredDocuments,
      this.allowNonLatinDocuments,
      this.allowDigitalIds,
      this.allowedProviders,
    );
  }
}

export default OrthogonalRestrictionsFilterBuilder;
