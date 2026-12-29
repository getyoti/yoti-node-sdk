declare namespace _default {
    /**
     * Decode all attributes.
     *
     * @param {Uint8Array} binaryData
     *
     * @returns {{attributes: Attribute[]}}
     */
    function decodeAttributeList(binaryData: Uint8Array): {
        attributes: Attribute[];
    };
    function encodeAttributeList(attributesData: any): Uint8Array<ArrayBufferLike>;
}
export default _default;
export type Attribute = import("protobufjs").Type;
