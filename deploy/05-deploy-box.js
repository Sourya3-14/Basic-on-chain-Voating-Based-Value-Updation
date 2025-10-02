const { network } = require("hardhat");
const { developmentChains } = require("../helper-hardhat-config");
const { verifyContract } = require("../utils/verify"); // Importing the verify function from utils/verify.js

module.exports = async function ({ getNamedAccounts, deployments }) {
  const { deploy, log } = deployments;
  const { deployer } = await getNamedAccounts();

  const args = [];
  const box = await deploy("Box", {
    from: deployer,
    args: args,
    log: true,
    waitConfirmations: network.config.blockConfirmations || 1,
  });

  log(`Box deployed at ${box.address}`);

  const timeLockDeployment = await deployments.get("TimeLock");
  const timeLock = await ethers.getContractAt(
    "TimeLock",
    timeLockDeployment.address
  );
  const boxContract = await ethers.getContractAt("Box", box.address);
  const transferTx = await boxContract.transferOwnership(timeLock.target);
  await transferTx.wait(1);
  console.log(
    `Ownership of Box transferred to TimeLock at ${timeLock.target}`
  );

  if (
    !developmentChains.includes(network.name) &&
    process.env.ETHERSCAN_API_KEY
  ) {
    log("Verifying...");
    await verifyContract(box.address, args);
  }

  log("____________________________________________________");
};

module.exports.tags = ["all", "box"];
