/**
 * Defines a source constraint for wanted attributes.
 *
 * @class SourceConstraint
 */
export default class SourceConstraint {
    /**
     * @param {WantedAnchor[]} anchors
     * @param {boolean} softPreference
     */
    constructor(anchors: WantedAnchor[], softPreference?: boolean);
    /** @private */
    private anchors;
    /** @private */
    private softPreference;
    /**
     * Returns serialized data for JSON.stringify()
     */
    toJSON(): {
        type: string;
        preferred_sources: {
            anchors: WantedAnchor[];
            soft_preference: boolean;
        };
    };
}
import WantedAnchor from './wanted.anchor.js';
