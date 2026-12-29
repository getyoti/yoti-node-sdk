import DynamicScenario from './dynamic.scenario.js';

/**
 * Builder for DynamicScenario.
 *
 * @class DynamicScenarioBuilder
 */
export default class DynamicScenarioBuilder {
  constructor() {
    /** @private */
    this.extensions = [];
  }

  /**
   * @param {string} callbackEndpoint
   */
  withCallbackEndpoint(callbackEndpoint) {
    this.callbackEndpoint = callbackEndpoint;
    return this;
  }

  /**
   * @typedef {import('./policy/dynamic.policy.js').default} DynamicPolicy
   * @param {DynamicPolicy} dynamicPolicy
   */
  withPolicy(dynamicPolicy) {
    this.dynamicPolicy = dynamicPolicy;
    return this;
  }

  /**
   * @typedef {import('./extension/extension.js').default} Extension
   *
   * @param {Extension} extension
   */
  withExtension(extension) {
    this.extensions.push(extension);
    return this;
  }

  /**
   * @param {Object} subject
   */
  withSubject(subject) {
    this.subject = subject;
    return this;
  }

  /**
   * @returns {DynamicScenario}
   */
  build() {
    return new DynamicScenario(
      this.callbackEndpoint,
      this.dynamicPolicy,
      this.extensions,
      this.subject,
    );
  }
}
