const MIN_DELAY = 3600; // 1 hour
const VOTING_PERIOD = 5; // 5 blocks
const VOTING_DELAY = 1; // 1 block
const QUORUM_PERCENTAGE = 4; // 4%

const networkConfig = {
  11155111: {
    name: "sepolia",
  },
  31337: {
    name: "hardhat",
  },
};
const developmentChains = ["hardhat", "localhost"];
const proposalsFile = "proposals.json";
module.exports = {
  MIN_DELAY,
  VOTING_PERIOD,
  VOTING_DELAY,
  QUORUM_PERCENTAGE,
  networkConfig,
  developmentChains,
  proposalsFile,
};
