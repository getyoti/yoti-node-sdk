require('dotenv').config();

const express = require('express');
const controllers = require('../controllers');
const { Cases, CasesMap } = require('../useCases');

const router = express.Router();

const {
  authenticityAndIdentityCheckController,
  documentComparisonCheckController,
  allowExpiredDocumentCheckController,
  allowNonLatinDocumentCheckController,
  faceComparisonCheckController,
  faceMatchCheckController,
  watchlistCheckController,
  suppressedScreensCheckController,
  didDocumentsCheckController,
  companyNameDemoController,
  withFamiliarFaceSearchCheckController,
} = controllers.useCasesControllers;

const caseIdToControllerMapping = {
  [Cases.DOCUMENT_AUTHENTICITY_AND_IDENTITY]:
    authenticityAndIdentityCheckController,
  [Cases.DOCUMENT_COMPARISON]: documentComparisonCheckController,
  [Cases.AllOW_NON_LATIN_DOCUMENT]: allowNonLatinDocumentCheckController,
  [Cases.AllOW_EXPIRED_DOCUMENT]: allowExpiredDocumentCheckController,
  [Cases.FACE_COMPARISON]: faceComparisonCheckController,
  [Cases.FACE_MATCH]: faceMatchCheckController,
  [Cases.WATCHLIST]: watchlistCheckController,
  [Cases.SUPPRESSED_SCREENS]: suppressedScreensCheckController,
  [Cases.WITH_DID_DOCUMENTS]: didDocumentsCheckController,
  [Cases.WITH_COMPANY_NAME]: companyNameDemoController,
  [Cases.WITH_FAMILIAR_FACE_SEARCH]: withFamiliarFaceSearchCheckController,
};

const casesEntries = [...CasesMap.entries()];

casesEntries.forEach(([caseId, caseDescription]) => {
  const { name, path } = caseDescription;
  const controller = caseIdToControllerMapping[caseId];
  if (controller) {
    router.get(path, controller);
  } else {
    console.warn(`No supported case "${caseId}": ${name}.`);
  }
});

router.use((_req, res) => res.send('Unknown use case!'));

module.exports = router;
