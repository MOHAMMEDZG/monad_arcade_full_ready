// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/Ownable.sol";
import "./ArcadeToken.sol";

contract FlipGame is Ownable {
    ArcadeToken public token;

    constructor(address tokenAddr, address initialOwner) Ownable() {
        token = ArcadeToken(tokenAddr);
        _transferOwnership(initialOwner);
    }

    function flip(bool guess) external {
        uint256 stake = 5 * 10 ** token.decimals();
        require(token.balanceOf(msg.sender) >= stake, "Not enough tokens");
        require(token.allowance(msg.sender, address(this)) >= stake, "Approve first");
        token.transferFrom(msg.sender, owner(), stake);
        if ((block.timestamp % 2 == 0) == guess) {
            token.transfer(msg.sender, 10 * 10 ** token.decimals());
        }
    }
}
