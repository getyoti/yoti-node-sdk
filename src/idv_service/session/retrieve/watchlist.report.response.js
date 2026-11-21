import ReportResponse from './report.response.js';

class WatchlistReportResponse extends ReportResponse {
  constructor(report) {
    const currentClass = new.target;
    if (currentClass === WatchlistReportResponse) {
      throw new Error('WatchlistReportResponse can not be instantiated');
    }

    super(report);
  }
}

export default WatchlistReportResponse;
