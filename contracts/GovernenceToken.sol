// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Votes.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Permit.sol";

contract GovernanceToken is ERC20, ERC20Permit, ERC20Votes {
    uint256 public s_maxSupply = 1000000 * 10 ** 18;

    constructor()
        ERC20("GovernanceToken", "GT")
        ERC20Permit("GovernanceToken") 
    {
        _mint(msg.sender, s_maxSupply);
    }

    // required overrides because of multiple inheritance
    function _update(
        address from,
        address to,
        uint256 value
    ) internal override(ERC20, ERC20Votes) {
        super._update(from, to, value);
    }

    function nonces(
        address owner
    ) public view override(ERC20Permit, Nonces) returns (uint256) {
        return super.nonces(owner);
    }

    function _maxSupply() internal view override(ERC20Votes) returns (uint256) {
        return s_maxSupply;
    }
}
