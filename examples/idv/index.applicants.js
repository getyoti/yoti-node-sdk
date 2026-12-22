const fs = require('node:fs');
require('dotenv').config();

const {
  IDVClient,
  // ApplicantFaceSourceBuilder,
  ApplicantFaceBuilder,
  ApplicantDescriptionBuilder,
  PoolDescriptionBuilder,
} = require('yoti');
const config = require('./config');

const idvClient = new IDVClient(config.YOTI_CLIENT_SDK_ID, config.YOTI_PEM);

const faceImage1 = fs.readFileSync('./faces/applicant-face-1.png');
const faceImage2 = fs.readFileSync('./faces/applicant-face-2.png');

async function main() {
  // NOTE: you can create a face from a session, see below
  //
  // const applicantFaceSource = new ApplicantFaceSourceBuilder()
  //   .withSessionId(sessionId)
  //   .withMediaId(mediaId)
  //   .build();
  //
  // const applicantFace = new ApplicantFaceBuilder()
  //   .withApplicantFaceSource(applicantFaceSource)
  //   .build();

  // NOTE: here create face from images
  const applicantFace = new ApplicantFaceBuilder()
    .withData(faceImage1.toString('base64'))
    .build();

  const applicantDescription = new ApplicantDescriptionBuilder()
    .withApplicantFace(applicantFace)
    .build();

  const createApplicantResult =
    await idvClient.createApplicant(applicantDescription);
  console.log(
    '✅ created applicant:\n',
    JSON.stringify(createApplicantResult, null, 2),
  );

  const applicantId = createApplicantResult.getId();

  const anotherApplicantFace = new ApplicantFaceBuilder()
    .withData(faceImage2.toString('base64'))
    .build();

  const addFaceResult = await idvClient.addApplicantFace(
    applicantId,
    anotherApplicantFace,
  );
  console.log(
    '✅ added another face to the applicant:\n',
    JSON.stringify(addFaceResult, null, 2),
  );

  const secondFaceId = addFaceResult.getId();

  let getApplicantResult = await idvClient.getApplicant(applicantId);
  console.log(
    '✅ fetched applicant:\n',
    JSON.stringify(getApplicantResult, null, 2),
  );

  console.assert(
    getApplicantResult.getFaces().getFaces().includes(secondFaceId),
    '❌ second face should be in the applicant faces!',
  );

  await idvClient.removeApplicantFace(applicantId, secondFaceId);
  console.log('✅ remove face from applicant');

  getApplicantResult = await idvClient.getApplicant(applicantId);

  console.assert(
    !getApplicantResult.getFaces().getFaces().includes(secondFaceId),
    '❌ second face should not be in the applicant faces anymore!',
  );

  const poolLabel = `my-pool-${Date.now()}`;

  const poolDescription = new PoolDescriptionBuilder()
    .withLabel(poolLabel)
    .build();

  const createPoolResult = await idvClient.createPool(poolDescription);
  console.log('✅ created pool:\n', JSON.stringify(createPoolResult, null, 2));

  const poolId = createPoolResult.getId();

  let getPoolResult = await idvClient.getPool(poolId);
  console.log('✅ fetched pool:\n', JSON.stringify(getPoolResult, null, 2));

  console.assert(
    getPoolResult.getApplicants().length === 0,
    '❌ there should not be any applicants in a brand new pool!',
  );

  await idvClient.addApplicantToPool(poolId, applicantId);
  console.log('✅ added applicant to pool');

  getPoolResult = await idvClient.getPool(poolId);
  console.log('✅ fetched pool:\n', JSON.stringify(getPoolResult, null, 2));

  console.assert(
    getPoolResult.getApplicants().length === 1,
    '❌ there should be 1 applicant in the pool!',
  );

  getApplicantResult = await idvClient.getApplicant(applicantId);
  console.log(
    '✅ fetched applicant:\n',
    JSON.stringify(getApplicantResult, null, 2),
  );

  console.assert(
    getApplicantResult.getPools().filter((pool) => pool.getId() === poolId)
      .length === 1,
    '❌ applicant pools should include the current pool!',
  );

  console.log('👀 you can now use the pool with 1 applicant and stop here', {
    poolId,
  });

  /* - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - */
  await idvClient.removeApplicantFromPool(poolId, applicantId);
  console.log('✅ removed applicant from pool');

  getPoolResult = await idvClient.getPool(poolId);
  console.log('✅ fetched pool:\n', JSON.stringify(getPoolResult, null, 2));
  console.assert(
    getPoolResult.getApplicants().length === 0,
    '❌ there should not be any applicants anymore!',
  );

  await idvClient.deletePool(poolId);
  console.log('✅ deleted pool!');

  try {
    getPoolResult = await idvClient.getPool(poolId);
    console.assert(!!getPoolResult, '❌ pool should not exist anymore!');
  } catch (e) {
    console.assert(!!e, '❌ fetching pool should have errored!');
  }
}

main().catch(console.error);
