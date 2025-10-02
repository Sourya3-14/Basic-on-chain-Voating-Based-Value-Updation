module.exports = async function ({ getNamedAccounts, deployments }) {
  const { deploy, log } = deployments;
  const { deployer } = await getNamedAccounts();

  const govrnorDeployment = await deployments.get("GovernorContract");
  const govrnor = await ethers.getContractAt(
    "GovernorContract",
    govrnorDeployment.address
  );
  const timeLockDeployment = await deployments.get("TimeLock");
  const timeLock = await ethers.getContractAt("TimeLock", timeLockDeployment.address);

  log("Setting up roles...");
  const proposerRole = await timeLock.PROPOSER_ROLE();
  console.log(`Proposer Role: ${proposerRole}`);
  const executorRole = await timeLock.EXECUTOR_ROLE();
  console.log(`Executor Role: ${executorRole}`);
  const adminRole = await timeLock.DEFAULT_ADMIN_ROLE();
  // const adminRole = await timeLock.CANCELLER_ROLE();
  console.log(`Admin Role: ${adminRole}`);
  const isAdmin = await timeLock.hasRole(adminRole, deployer);
  console.log("Deployer is admin?", isAdmin);


  //granting roles

  const proposerTx = await timeLock.grantRole(proposerRole, govrnor.target);
  await proposerTx.wait(1);
  console.log(
    `Proposer role granted to GovernorContract at ${govrnor.target}`
  );
  const executorTx = await timeLock.grantRole(executorRole, ethers.ZeroAddress);
  //nobody is given executor role means everyone can execute ont know how?
  await executorTx.wait(1);
  console.log(`Executor role granted to everyone`);

  const revokeTx = await timeLock.revokeRole(adminRole, deployer);
  await revokeTx.wait(1);
  console.log(`Admin role revoked from deployer ${deployer}`);

  log("Setup of GovernorContract and TimeLock is done!");
  log("____________________________________________________");
};

module.exports.tags = ["all", "setup"];
