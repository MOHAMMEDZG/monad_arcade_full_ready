// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/Ownable.sol";
import "./ArcadeToken.sol";

contract SpinGame is Ownable {
    ArcadeToken public token;

    constructor(address tokenAddr, address initialOwner) Ownable() {
        token = ArcadeToken(tokenAddr);
        _transferOwnership(initialOwner);
    }

    function spin(uint256 number) external {
        uint256 stake = 15 * 10 ** token.decimals();
        require(token.balanceOf(msg.sender) >= stake, "Not enough tokens");
        require(token.allowance(msg.sender, address(this)) >= stake, "Approve first");
        token.transferFrom(msg.sender, owner(), stake);

        if (number == (block.timestamp % 10)) {
            token.transfer(msg.sender, 50 * 10 ** token.decimals());
        }
    }
}
