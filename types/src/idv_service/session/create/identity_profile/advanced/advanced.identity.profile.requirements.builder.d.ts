export default AdvancedIdentityProfileRequirementsBuilder;
declare class AdvancedIdentityProfileRequirementsBuilder {
    /** @private {AdvancedIdentityProfile[]} */
    private profiles;
    /**
     * @param {AdvancedIdentityProfile} profile
     * @returns {AdvancedIdentityProfileRequirementsBuilder}
     */
    withProfile(profile: AdvancedIdentityProfile): AdvancedIdentityProfileRequirementsBuilder;
    /**
     * @returns {AdvancedIdentityProfileRequirements}
     */
    build(): AdvancedIdentityProfileRequirements;
}
import AdvancedIdentityProfile from './advanced.identity.profile.js';
import AdvancedIdentityProfileRequirements from './advanced.identity.profile.requirements.js';
