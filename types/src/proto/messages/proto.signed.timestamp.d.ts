declare namespace _default {
    /**
     * @param {Uint8Array} binaryData
     * @returns {{version: number, timestamp: number}}
     */
    function decodeSignedTimeStamp(binaryData: Uint8Array): {
        version: number;
        timestamp: number;
    };
    function encodeSignedTimeStamp(notificationData: any): Uint8Array<ArrayBufferLike>;
}
export default _default;
