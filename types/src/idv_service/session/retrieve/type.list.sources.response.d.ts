export default TypeListSourcesResponse;
declare class TypeListSourcesResponse extends CaSourcesResponse {
    /** @private */
    private types;
    /**
     *
     * @return {string[]}
     */
    getTypes(): string[];
}
import CaSourcesResponse from './ca.sources.response.js';
