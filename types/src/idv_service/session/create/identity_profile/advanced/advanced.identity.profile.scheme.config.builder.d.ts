export default AdvancedIdentityProfileSchemeConfigBuilder;
declare class AdvancedIdentityProfileSchemeConfigBuilder {
    /**
     * @param {DocumentFilter} filter
     * @returns {AdvancedIdentityProfileSchemeConfigBuilder}
     */
    withFilter(filter: DocumentFilter): AdvancedIdentityProfileSchemeConfigBuilder;
    filter: DocumentFilter;
    /**
     * @returns {AdvancedIdentityProfileSchemeConfig}
     */
    build(): AdvancedIdentityProfileSchemeConfig;
}
import DocumentFilter from '../../filters/document.filter.js';
import AdvancedIdentityProfileSchemeConfig from './advanced.identity.profile.scheme.config.js';
