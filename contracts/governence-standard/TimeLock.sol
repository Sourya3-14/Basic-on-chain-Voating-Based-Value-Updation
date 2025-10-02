// SPDX-License-Identifier:MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/governance/TimelockController.sol";

contract TimeLock is TimelockController {
    // minDelay: the minimum delay before executing a queued proposal
    // proposers: the addresses allowed to propose and queue operations
    // executors: the addresses allowed to execute queued operations
    constructor(
        uint256 minDelay,
        address[] memory proposers,
        address[] memory executors
    ) TimelockController(minDelay, proposers, executors, msg.sender) {}
}
