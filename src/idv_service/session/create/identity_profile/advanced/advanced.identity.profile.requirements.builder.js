import Validation from '../../../../../yoti_common/validation.js';
import AdvancedIdentityProfile from './advanced.identity.profile.js';
import AdvancedIdentityProfileRequirements from './advanced.identity.profile.requirements.js';

class AdvancedIdentityProfileRequirementsBuilder {
  constructor() {
    /** @private {AdvancedIdentityProfile[]} */
    this.profiles = [];
  }

  /**
   * @param {AdvancedIdentityProfile} profile
   * @returns {AdvancedIdentityProfileRequirementsBuilder}
   */
  withProfile(profile) {
    Validation.instanceOf(profile, AdvancedIdentityProfile, 'profile');
    this.profiles.push(profile);
    return this;
  }

  /**
   * @returns {AdvancedIdentityProfileRequirements}
   */
  build() {
    return new AdvancedIdentityProfileRequirements(this.profiles);
  }
}

export default AdvancedIdentityProfileRequirementsBuilder;
