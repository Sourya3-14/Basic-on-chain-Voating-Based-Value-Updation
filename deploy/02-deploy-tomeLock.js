const { network } = require("hardhat");
const { developmentChains, MIN_DELAY } = require("../helper-hardhat-config");
const { verifyContract } = require("../utils/verify"); // Importing the verify function from utils/verify.js

module.exports = async function ({ getNamedAccounts, deployments }) {
  const { deploy, log } = deployments;
  const { deployer } = await getNamedAccounts();

  const args = [MIN_DELAY, [], []];
  const timeLock = await deploy("TimeLock", {
    from: deployer,
    args: args,
    log: true,
    waitConfirmations: network.config.blockConfirmations || 1,
  });

  log(`TimeLock deployed at ${timeLock.address}`);


  if (
    !developmentChains.includes(network.name) &&
    process.env.ETHERSCAN_API_KEY
  ) {
    log("Verifying...");
    await verifyContract(timeLock.address, args);
  }

  log("____________________________________________________");
};

module.exports.tags = ["all", "timelock"];
