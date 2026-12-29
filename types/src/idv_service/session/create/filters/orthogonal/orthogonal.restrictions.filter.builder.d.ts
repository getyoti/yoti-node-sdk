export default OrthogonalRestrictionsFilterBuilder;
export type AllowedProvider = import("./../allowed.provider.js").default;
/**
 * @typedef {import('./../allowed.provider.js').default} AllowedProvider
 */
declare class OrthogonalRestrictionsFilterBuilder {
    /**
     * @param {string[]} countryCodes
     *
     * @returns {this}
     */
    withWhitelistedCountries(countryCodes: string[]): this;
    countryRestriction: CountryRestriction;
    /**
     * @param {string[]} countryCodes
     *
     * @returns {this}
     */
    withBlacklistedCountries(countryCodes: string[]): this;
    /**
     * @param {string[]} documentTypes
     *
     * @returns {this}
     */
    withWhitelistedDocumentTypes(documentTypes: string[]): this;
    typeRestriction: TypeRestriction;
    /**
     * @param {string[]} documentTypes
     *
     * @returns {this}
     */
    withBlacklistedDocumentTypes(documentTypes: string[]): this;
    /**
     * @param {Boolean} allowExpiredDocuments
     *
     * @returns {this}
     */
    withAllowExpiredDocuments(allowExpiredDocuments: boolean): this;
    allowExpiredDocuments: boolean;
    /**
     * @param {Boolean} allowNonLatinDocuments
     *
     * @returns {this}
     */
    withAllowNonLatinDocuments(allowNonLatinDocuments: boolean): this;
    allowNonLatinDocuments: boolean;
    /**
     * @param {Boolean} allowDigitalIds
     *
     * @returns {this}
     */
    withAllowDigitalIds(allowDigitalIds: boolean): this;
    allowDigitalIds: boolean;
    /**
     * @param {AllowedProvider[]} allowedProviders
     *
     * @returns {this}
     */
    withAllowedProviders(allowedProviders: AllowedProvider[]): this;
    allowedProviders: import("./../allowed.provider.js").default[];
    /**
     * @returns {OrthogonalRestrictionsFilter}
     */
    build(): OrthogonalRestrictionsFilter;
}
import CountryRestriction from './country.restriction.js';
import TypeRestriction from './type.restriction.js';
import OrthogonalRestrictionsFilter from './orthogonal.restrictions.filter.js';
