export default ProfileCheckResponse;
declare class ProfileCheckResponse extends CheckResponse {
    /** @private */
    private generatedProfile;
    /**
     * @returns {GeneratedProfileResponse}
     */
    getGeneratedProfile(): GeneratedProfileResponse;
}
import CheckResponse from './check.response.js';
import GeneratedProfileResponse from './generated.profile.response.js';
