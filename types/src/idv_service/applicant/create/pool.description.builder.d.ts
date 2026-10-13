export default PoolDescriptionBuilder;
/**
 * Builder to assist the creation of {@link PoolDescription}.
 *
 * @class PoolDescriptionBuilder
 */
declare class PoolDescriptionBuilder {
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
     * Builds the {@link PoolDescription} based on the values supplied to the builder
     *
     * @returns {PoolDescription}
     */
    build(): PoolDescription;
}
import PoolDescription from './pool.description.js';
