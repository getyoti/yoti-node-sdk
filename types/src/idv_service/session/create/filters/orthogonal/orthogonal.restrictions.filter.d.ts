export default OrthogonalRestrictionsFilter;
export type AllowedProvider = import("./../allowed.provider.js").default;
/**
 * @typedef {import('./../allowed.provider.js').default} AllowedProvider
 */
declare class OrthogonalRestrictionsFilter extends DocumentFilter {
    /**
     * @param {CountryRestriction} countryRestriction
     * @param {TypeRestriction} typeRestriction
     * @param {Boolean} allowExpiredDocuments
     * @param {Boolean} allowNonLatinDocuments
     * @param {boolean} allowDigitalIds
     * @param {AllowedProvider[]} allowedProviders
     */
    constructor(countryRestriction: CountryRestriction, typeRestriction: TypeRestriction, allowExpiredDocuments: boolean, allowNonLatinDocuments: boolean, allowDigitalIds: boolean, allowedProviders: AllowedProvider[]);
    /** @private */
    private countryRestriction;
    /** @private */
    private typeRestriction;
}
import DocumentFilter from '../document.filter.js';
import CountryRestriction from './country.restriction.js';
import TypeRestriction from './type.restriction.js';
