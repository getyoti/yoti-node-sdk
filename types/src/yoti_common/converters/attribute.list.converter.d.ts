export const AttributeListConverter: {
    new (): {};
    convertAttributeList(attributes?: any[]): {
        name: any;
        value: any;
        sources: import("../../data_type/anchor.js").default[];
        verifiers: import("../../data_type/anchor.js").default[];
        anchors: {
            [x: string]: import("../../data_type/anchor.js").default[];
        };
        id: any;
    }[];
};
