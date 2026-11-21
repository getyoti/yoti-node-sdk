export default RequiredSupplementaryDocument;
declare class RequiredSupplementaryDocument extends RequiredDocument {
    /**
     * @param {Objective} objective
     * @param {string[]} documentTypes
     * @param {string[]} countryCodes
     */
    constructor(objective: Objective, documentTypes: string[], countryCodes: string[]);
    /** @private */
    private objective;
    /** @private */
    private documentTypes;
    /** @private */
    private countryCodes;
    toJSON(): {
        type: string;
    } & {
        objective: Objective;
        document_types: string[];
        country_codes: string[];
    };
}
import RequiredDocument from './required.document.js';
import Objective from '../objective/objective.js';
