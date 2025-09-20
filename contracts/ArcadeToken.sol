// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract ArcadeToken is ERC20, Ownable {
    constructor(address initialOwner) ERC20("Arcade Token", "ARC") Ownable() {
        _mint(initialOwner, 1_000_000 * 10 ** decimals());
        _transferOwnership(initialOwner); 
    }
}