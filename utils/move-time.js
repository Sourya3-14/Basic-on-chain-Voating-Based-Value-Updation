const { network, ethers } = require("hardhat");

async function moveTime(amount) {
  console.log("Moving Time...");
  await ethers.provider.send("evm_increaseTime", [amount]);
  console.log(`Moved ${amount} seconds`);
}

module.exports = { moveTime };
