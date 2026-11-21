import ProfileCheckResponse from './profile.check.response.js';

class WatchlistCheckResponse extends ProfileCheckResponse {
  constructor(check) {
    const currentClass = new.target;
    if (currentClass === WatchlistCheckResponse) {
      throw new Error('WatchlistCheckResponse can not be instantiated');
    }
    super(check);
  }
}

export default WatchlistCheckResponse;
