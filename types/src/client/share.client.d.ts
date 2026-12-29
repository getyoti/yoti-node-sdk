export default ShareClient;
/**
 * @class ShareClient
 */
declare class ShareClient {
    /**
     * @param {string} sdkId
     * @param {string} pem
     * @param {{apiUrl?: string}} options
     */
    constructor(sdkId: string, pem: string, { apiUrl }?: {
        apiUrl?: string;
    });
    /** @private */
    private sdkId;
    /** @private */
    private pem;
    /** @private */
    private profileService;
    /** @private */
    private dynamicShareService;
    /**
     * Get the activity details for a token. Amongst others contains the user profile with
     * the user's attributes you have selected in your application configuration.
     *
     * Note: encrypted tokens should only be used once. You should not invoke this method
     * multiple times with the same token.
     *
     * @param {string} encryptedConnectToken
     *   Encrypted Yoti token (can be only decrypted with your application's private key).
     *   Note that this token must only be used once.
     *
     * @returns {Promise} Resolving ActivityDetails instance holding the user's attributes
     */
    getActivityDetails(encryptedConnectToken: string): Promise<any>;
    /**
     * Given a dynamic scenario, get a custom QR code denoted by the dynamic policy
     * provided in the request.
     *
     * @typedef {import('./../dynamic_sharing_service/dynamic.scenario.js').default} DynamicScenario
     * @typedef {import('./../dynamic_sharing_service/share.url.result.js').default} ShareUrlResult
     *
     * @param {DynamicScenario} dynamicScenario - defines the wanted attribute list
     *
     * @returns {Promise<ShareUrlResult>}
     */
    createShareUrl(dynamicScenario: import("./../dynamic_sharing_service/dynamic.scenario.js").default): Promise<import("./../dynamic_sharing_service/share.url.result.js").default>;
}
