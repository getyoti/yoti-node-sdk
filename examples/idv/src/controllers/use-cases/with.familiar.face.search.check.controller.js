const {
  IDVClient,
  SessionSpecificationBuilder,
  SdkConfigBuilder,
  RequestedTextExtractionTaskBuilder,
  RequestedDocumentAuthenticityCheckBuilder,
  RequestedFamiliarFaceSearchCheckBuilder,
  IDVConstants,
} = require('yoti');
const config = require('../../../config');

const withMatch = false; // change it to true if you want matching
const poolId = undefined; // add your poolId

async function createSession() {
  const idvClient = new IDVClient(config.YOTI_CLIENT_SDK_ID, config.YOTI_PEM);

  if (!poolId) {
    throw new Error(`"poolId" must be provided, check file "${__filename}"!`);
  }

  const sessionSpec = new SessionSpecificationBuilder()
    .withClientSessionTokenTtl(600) // 10 minutes
    .withResourcesTtl(90000) // session TTL(10 minutes) + 24 hours(minimum required)
    .withUserTrackingId('some-user-tracking-id')
    .withRequestedCheck(
      new RequestedDocumentAuthenticityCheckBuilder()
        .withManualCheckNever()
        .build(),
    )
    .withRequestedCheck(
      new RequestedFamiliarFaceSearchCheckBuilder()
        .withPoolId(poolId)
        .withApprovalCriteria(
          withMatch ? IDVConstants.MATCH : IDVConstants.NO_MATCH,
        )
        .build(),
    )
    .withRequestedTask(
      new RequestedTextExtractionTaskBuilder()
        .withManualCheckFallback()
        .withChipDataDesired()
        .withCreateExpandedDocumentFields(true) // default is false
        .build(),
    )
    .withSdkConfig(
      new SdkConfigBuilder()
        .withAllowsCameraAndUpload()
        .withPrimaryColour('#2d9fff')
        .withSecondaryColour('#FFFFFF')
        .withFontColour('#FFFFFF')
        .withLocale('en-GB')
        .withPresetIssuingCountry('GBR')
        .withSuccessUrl(`${config.YOTI_APP_BASE_URL}/success`)
        .withErrorUrl(`${config.YOTI_APP_BASE_URL}/error`)
        .withAllowHandoff(true)
        .withIdDocumentTextExtractionGenericRetries(3)
        .withIdDocumentTextExtractionReclassificationRetries(3)
        .build(),
    )
    .build();

  return idvClient.createSession(sessionSpec);
}

module.exports = async (req, res) => {
  try {
    const session = await createSession();

    req.session.IDV_SESSION_ID = session.getSessionId();
    req.session.IDV_SESSION_TOKEN = session.getClientSessionToken();

    res.render('pages/session', {
      sessionId: req.session.IDV_SESSION_ID,
      iframeUrl: `${config.YOTI_IDV_IFRAME_URL}?sessionID=${req.session.IDV_SESSION_ID}&sessionToken=${req.session.IDV_SESSION_TOKEN}`,
    });
  } catch (error) {
    res.render('pages/error', { error });
  }
};
