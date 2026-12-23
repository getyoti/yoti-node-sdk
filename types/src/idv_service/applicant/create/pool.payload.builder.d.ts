export default PoolPayloadBuilder;
/**
 * Builder to assist the creation of {@link PoolPayload}.
 *
 * @class PoolPayloadBuilder
 */
declare class PoolPayloadBuilder {
    /**
     * Sets the label
     *
     * @param {string} label
     *
     * @returns {this}
     */
    withLabel(label: string): this;
    label: string;
    /**
     * Builds the {@link PoolPayload} based on the values supplied to the builder
     *
     * @returns {PoolPayload}
     */
    build(): PoolPayload;
}
import PoolPayload from './pool.payload.js';
