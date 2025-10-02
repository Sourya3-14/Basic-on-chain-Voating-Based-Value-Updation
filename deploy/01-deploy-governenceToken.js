const { network } = require("hardhat");
const { developmentChains } = require("../helper-hardhat-config");
const { verifyContract } = require("../utils/verify"); // Importing the verify function from utils/verify.js

module.exports = async function ({ getNamedAccounts, deployments }) {
  const { deploy, log } = deployments;
  const { deployer } = await getNamedAccounts();

  const args = [];
  const govtoken = await deploy("GovernanceToken", {
    from: deployer,
    args: args,
    log: true,
    waitConfirmations: network.config.blockConfirmations || 1,
  });

  log(`GovernenceToken deployed at ${govtoken.address}`);

  //
  const delegate = await ethers.getContractAt(
    "GovernanceToken",
    govtoken.address
  );
  const tx = await delegate.delegate(deployer);
  await tx.wait(1);
  console.log(`Checkpoints: ${await delegate.numCheckpoints(deployer)}`);

  if (
    !developmentChains.includes(network.name) &&
    process.env.ETHERSCAN_API_KEY
  ) {
    log("Verifying...");
    await verifyContract(govToken.address, args);
  }

  log("____________________________________________________");
};

module.exports.tags = ["all", "govtoken"];
