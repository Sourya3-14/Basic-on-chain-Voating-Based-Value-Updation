const { network, ethers } = require("hardhat");

async function moveBlocks(amount) {
  console.log("Moving blocks...");
  for (let index = 0; index < amount; index++) {
    await ethers.provider.send("evm_mine", []);
  }
  console.log(`Moved ${amount} blocks`);
}

module.exports = { moveBlocks };
