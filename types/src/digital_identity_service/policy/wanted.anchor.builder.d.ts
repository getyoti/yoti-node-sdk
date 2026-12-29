/**
 * Builder for WantedAnchor.
 *
 * @class WantedAnchorBuilder
 */
export default class WantedAnchorBuilder {
    /**
     * @param {string} value
     * @returns this
     */
    withValue(value: string): this;
    value: string;
    /**
     * @param {string} subType
     * @returns this
     */
    withSubType(subType: string): this;
    subType: string;
    /**
     * @returns {WantedAnchor}
     */
    build(): WantedAnchor;
}
import WantedAnchor from './wanted.anchor.js';
