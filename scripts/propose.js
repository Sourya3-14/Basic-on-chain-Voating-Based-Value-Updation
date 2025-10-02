const { ethers, deployments, network } = require("hardhat");
const {
  developmentChains,
  VOTING_DELAY,
  proposalsFile,
} = require("../helper-hardhat-config");
const { moveBlocks } = require("../utils/move-blocks");
const fs = require("fs");

async function propose(functionToCall, args, proposalDescription) {

  let deployment = await deployments.get("GovernorContract");
  const governor = await ethers.getContractAt(
    "GovernorContract",
    deployment.address
  );

  deployment = await deployments.get("Box");
  const box = await ethers.getContractAt("Box", deployment.address);

  const encodedFunctionCall = box.interface.encodeFunctionData(
    functionToCall,
    args
  );
  console.log(`Encoded function call: ${encodedFunctionCall}`);
  console.log(`Proposing ${functionToCall} on ${box.target} with ${args}`);
  console.log(`Proposal Description:\n${proposalDescription}`);

  const proposeTx = await governor.propose(
    [box.target],
    [0],
    [encodedFunctionCall],
    proposalDescription
  );
  const proposeReceipt = await proposeTx.wait(1);

  if (developmentChains.includes(network.name)) {
    await moveBlocks(VOTING_DELAY + 1);
  }

  const proposalId = proposeReceipt.logs[0].args.proposalId;
  let proposals;
  try {
    proposals = JSON.parse(fs.readFileSync(proposalsFile, "utf8"));
  } catch (e) {
    proposals = {};
  }

  if (!proposals[network.config.chainId.toString()]) {
    proposals[network.config.chainId.toString()] = [];
  }

  proposals[network.config.chainId.toString()].push(proposalId.toString());

  fs.writeFileSync(proposalsFile, JSON.stringify(proposals, null, 2));
  console.log(
    `Proposal: ${
      proposals[network.config.chainId.toString()][
        proposals[network.config.chainId.toString()].length - 1
      ]
    }`
  );
}

propose("store", [42], "Proposal #1: Store 42 in the Box!")
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
