const { network } = require("hardhat");
const {
  developmentChains,
  VOTING_DELAY,
  VOTING_PERIOD,
  QUORUM_PERCENTAGE,
} = require("../helper-hardhat-config");
const { verifyContract } = require("../utils/verify"); // Importing the verify function from utils/verify.js

module.exports = async function ({ getNamedAccounts, deployments }) {
  const { deploy, log } = deployments;
  const { deployer } = await getNamedAccounts();

  const govToken = await deployments.get("GovernanceToken");
  const timeLock = await deployments.get("TimeLock");
  const args = [
    govToken.address,
    timeLock.address,
    VOTING_DELAY,
    VOTING_PERIOD,
    QUORUM_PERCENTAGE,
  ];
  const GovCon = await deploy("GovernorContract", {
    from: deployer,
    args: args,
    log: true,
    waitConfirmations: network.config.blockConfirmations || 1,
  });

  log(`GovernorContract deployed at ${GovCon.address}`);

  if (
    !developmentChains.includes(network.name) &&
    process.env.ETHERSCAN_API_KEY
  ) {
    log("Verifying...");
    await verifyContract(GovCon.address, args);
  }

  log("____________________________________________________");
};

module.exports.tags = ["all", "govcon"];
