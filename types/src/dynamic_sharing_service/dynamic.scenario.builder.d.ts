/**
 * Builder for DynamicScenario.
 *
 * @class DynamicScenarioBuilder
 */
export default class DynamicScenarioBuilder {
    /** @private */
    private extensions;
    /**
     * @param {string} callbackEndpoint
     */
    withCallbackEndpoint(callbackEndpoint: string): this;
    callbackEndpoint: string;
    /**
     * @typedef {import('./policy/dynamic.policy.js').default} DynamicPolicy
     * @param {DynamicPolicy} dynamicPolicy
     */
    withPolicy(dynamicPolicy: import("./policy/dynamic.policy.js").default): this;
    dynamicPolicy: import("./policy/dynamic.policy.js").default;
    /**
     * @typedef {import('./extension/extension.js').default} Extension
     *
     * @param {Extension} extension
     */
    withExtension(extension: import("./extension/extension.js").default): this;
    /**
     * @param {Object} subject
     */
    withSubject(subject: any): this;
    subject: any;
    /**
     * @returns {DynamicScenario}
     */
    build(): DynamicScenario;
}
import DynamicScenario from './dynamic.scenario.js';
