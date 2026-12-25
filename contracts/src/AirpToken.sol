// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {ERC20Burnable} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";

/// AIRP: 1,000,000,000 tokens minted once. No owner, no mint function, no pause, no transfer tax.
contract AirpToken is ERC20, ERC20Burnable {
    constructor(address recipient) ERC20("AIRP Global", "AIRP") {
        _mint(recipient, 1_000_000_000e18);
    }
}
