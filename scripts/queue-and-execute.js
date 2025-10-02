const { ethers, deployments, network } = require("hardhat");
const { moveTime } = require("../utils/move-time");
const { moveBlocks } = require("../utils/move-blocks");
const { developmentChains, MIN_DELAY } = require("../helper-hardhat-config");

async function queueAndExecute() {
  console.log("Queueing and executing proposal...");
  const args = [42];
  let deployment = await deployments.get("Box");
  const box = await ethers.getContractAt("Box", deployment.address);
  const encodedFunctionCall = box.interface.encodeFunctionData("store", args);
  const descriptionHash = ethers.keccak256(
    ethers.toUtf8Bytes("Proposal #1: Store 42 in the Box!")
  );
  deployment = await deployments.get("GovernorContract");
  const governor = await ethers.getContractAt(
    "GovernorContract",
    deployment.address
  );
  console.log("Queueing...");
  const queueTx = await governor.queue(
    [box.target],
    [0],
    [encodedFunctionCall],
    descriptionHash
  );
  await queueTx.wait(1);
  if (developmentChains.includes(network.name)) {
    await moveTime(MIN_DELAY + 1);
    await moveBlocks(1);
  }

  console.log("Executing...");
  const executeTx = await governor.execute(
    [box.target],
    [0],
    [encodedFunctionCall],
    descriptionHash
  );
  await executeTx.wait(1);
  const boxNewValue = await box.retrieve();
  console.log(`Box new value: ${boxNewValue}`);
}
queueAndExecute()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
