import IDVConstants from '../../../idv.constants.js';
import Objective from './objective.js';

class ProofOfAddressObjective extends Objective {
  constructor() {
    super(IDVConstants.PROOF_OF_ADDRESS);
  }
}

export default ProofOfAddressObjective;
