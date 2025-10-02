const index = 0;
const { network, deployments } = require("hardhat");
const {
  proposalsFile,
  developmentChains,
  VOTING_PERIOD,
} = require("../helper-hardhat-config");
const fs = require("fs");
const { moveBlocks } = require("../utils/move-blocks");

async function main(proposalIndex) {
  let proposals;
  try {
    proposals = JSON.parse(fs.readFileSync(proposalsFile, "utf8"));
  } catch (e) {
    proposals = {};
  }
  if (!proposals[network.config.chainId.toString()])
    proposals[network.config.chainId.toString()] = [];

  const proposalId =
    proposals[network.config.chainId.toString()][proposalIndex.toString()];
  // 0 = against, 1 = for, 2 = abstain
  const voteWay = 1;
  const reason = "I like this proposal";
  const deployment = await deployments.get("GovernorContract");
  const governor = await ethers.getContractAt(
    "GovernorContract",
    deployment.address
  );
  const voteTxResponse = await governor.castVoteWithReason(
    proposalId,
    voteWay,
    reason
  );
  await voteTxResponse.wait(1);
  const proposalVotes = await governor.proposalVotes(proposalId);
  console.log("For votes:", proposalVotes.forVotes.toString());
  console.log("Against votes:", proposalVotes.againstVotes.toString());
  console.log("Abstain votes:", proposalVotes.abstainVotes.toString());

  if (developmentChains.includes(network.name)) {
    await moveBlocks(VOTING_PERIOD + 1);
  }
  console.log(`Voted on proposal ${proposalId}`);
  const state = await governor.state(proposalId);
  console.log("Proposal state:", state);

}

main(index)
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
