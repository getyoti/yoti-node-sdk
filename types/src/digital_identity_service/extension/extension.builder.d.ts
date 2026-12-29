/**
 * Builder for Extension.
 *
 * @class ExtensionBuilder
 */
export default class ExtensionBuilder {
    /**
     * @param {string} type
     */
    withType(type: string): this;
    type: string;
    /**
     * @param {*} content
     */
    withContent(content: any): this;
    content: any;
    /**
     * @returns {Extension}
     */
    build(): Extension;
}
import Extension from './extension.js';
