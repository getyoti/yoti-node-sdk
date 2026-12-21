/**
 * Service Class to handle interactions with the dynamic share API
 *
 * @class DynamicShareService
 */
export default class DynamicShareService {
    /**
     * @param {string} sdkId
     * @param {string|Buffer} pem
     * @param {{apiUrl?: string}} options
     */
    constructor(sdkId: string, pem: string | Buffer, { apiUrl }?: {
        apiUrl?: string;
    });
    /** @private */
    private sdkId;
    /** @private */
    private pem;
    /** @private */
    private apiUrl;
    createShareUrl(dynamicScenario: any): Promise<any>;
}
