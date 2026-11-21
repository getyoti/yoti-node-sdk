import CheckResponse from './check.response.js';
import GeneratedProfileResponse from './generated.profile.response.js';

class ProfileCheckResponse extends CheckResponse {
  constructor(check) {
    super(check);

    if (check.generated_profile) {
      /** @private */
      this.generatedProfile = new GeneratedProfileResponse(
        check.generated_profile,
      );
    }
  }

  /**
   * @returns {GeneratedProfileResponse}
   */
  getGeneratedProfile() {
    return this.generatedProfile;
  }
}

export default ProfileCheckResponse;
