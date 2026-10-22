export { default as DynamicScenarioBuilder } from "./dynamic.scenario.builder.js";
export { default as ExtensionBuilder } from "./extension/extension.builder.js";
export { default as LocationConstraintExtensionBuilder } from "./extension/location.constraint.extension.builder.js";
export { default as ThirdPartyAttributeExtensionBuilder } from "./extension/third.party.attribute.extension.builder.js";
export { default as TransactionalFlowExtensionBuilder } from "./extension/transactional.flow.extension.builder.js";
export { default as ConstraintsBuilder } from "./policy/constraints.builder.js";
export { default as DynamicPolicyBuilder } from "./policy/dynamic.policy.builder.js";
export { default as SourceConstraintBuilder } from "./policy/source.constraint.builder.js";
export { default as WantedAnchorBuilder } from "./policy/wanted.anchor.builder.js";
export { default as WantedAttributeBuilder } from "./policy/wanted.attribute.builder.js";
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
    /** @private */
    private authStrategy;
    createShareUrl(dynamicScenario: any): Promise<any>;
}
export function createShareUrl(dynamicScenario: DynamicScenario, pem: string, sdkId: string): Promise<any>;
import DynamicScenario from './dynamic.scenario.js';
