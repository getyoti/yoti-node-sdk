declare namespace _default {
    /**
     * @typedef {{data: Buffer, contentType: number}} Value
     *
     * @param {Uint8Array} value
     * @returns {{values: Value[]}}
     */
    function decodeMultiValue(value: Uint8Array): {
        values: {
            data: Buffer;
            contentType: number;
        }[];
    };
}
export default _default;
