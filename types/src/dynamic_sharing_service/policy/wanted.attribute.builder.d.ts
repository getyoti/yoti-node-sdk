/**
 * Builder for WantedAttribute.
 *
 * @class WantedAttributeBuilder
 */
export default class WantedAttributeBuilder {
    /**
     * @param {string} name
     */
    withName(name: string): this;
    name: string;
    /**
     * @param {string} derivation
     */
    withDerivation(derivation: string): this;
    derivation: string;
    /**
     * @typedef {import('./constraints.js').default} Constraints
     *
     * @param {Constraints} constraints
     */
    withConstraints(constraints: import("./constraints.js").default): this;
    constraints: import("./constraints.js").default;
    /**
     * @param {boolean} acceptSelfAsserted
     */
    withAcceptSelfAsserted(acceptSelfAsserted?: boolean): this;
    acceptSelfAsserted: boolean;
    /**
     * @param {string} alternativeName
     */
    withAlternativeName(alternativeName: string): this;
    alternativeNames: any;
    /**
     * @param {string[]} alternativeNames
     */
    withAlternativeNames(alternativeNames: string[]): this;
    /**
     * @param {boolean} [optional=true]
     */
    withOptional(optional?: boolean): this;
    optional: boolean;
    /**
     * @returns {WantedAttribute}
     */
    build(): WantedAttribute;
}
import WantedAttribute from './wanted.attribute.js';
