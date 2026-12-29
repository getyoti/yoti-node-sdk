export const AttributeConverter: {
    new (): {};
    convertValueBasedOnAttributeName(value: any, name: any): any;
    convertValueBasedOnContentType(value: any, contentType: any): any;
    convertMultiValue(value: any): MultiValue;
};
import MultiValue from '../../data_type/multi.value.js';
