// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {VestingWallet} from "@openzeppelin/contracts/finance/VestingWallet.sol";

interface ITge { function tgeTime() external view returns (uint256); }

/// Linear vesting for one allocation (ecosystem, marketing, team, staking), counted from the presale's TGE.
/// `offset` is the cliff: nothing unlocks before TGE + offset, then the allocation unlocks linearly.
contract AirpVesting is VestingWallet {
    ITge public immutable presale;
    uint256 public immutable offset;

    constructor(address beneficiary, ITge presale_, uint64 offset_, uint64 duration_) VestingWallet(beneficiary, 0, duration_) {
        require(presale_.tgeTime() > block.timestamp, "TGE passed");
        presale = presale_;
        offset = offset_;
    }

    function start() public view override returns (uint256) {
        return presale.tgeTime() + offset;
    }
}
