// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/Ownable.sol";
import "./ArcadeToken.sol";

contract CatchGame is Ownable {
    ArcadeToken public token;

    constructor(address tokenAddr, address initialOwner) Ownable() {
        token = ArcadeToken(tokenAddr);
        _transferOwnership(initialOwner);
    }

    function play() external {
        uint256 stake = 10 * 10 ** token.decimals();
        require(token.balanceOf(msg.sender) >= stake, "Not enough tokens");
        require(token.allowance(msg.sender, address(this)) >= stake, "Approve first");
        token.transferFrom(msg.sender, owner(), stake);
        token.transfer(msg.sender, 20 * 10 ** token.decimals());
    }
}
