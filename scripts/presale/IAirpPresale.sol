// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// The functions the website calls. Keep these exact names and types in the presale
/// contract (extra functions are fine), then put its address in src/lib/chain.ts
/// (PRESALE_CONTRACT) and redeploy the site.
interface IAirpPresale {
    /// Buy with BNB. msg.value is the BNB paid; the contract prices it with the
    /// Chainlink BNB/USD feed (0x0567F2323251f0Aab15c8dFb1967E4e8A7D42aeE on BSC).
    function buyWithBNB() external payable;

    /// Buy with USDT (BEP-20, 0x55d398326f99059fF775485246999027B3197955, 18 decimals).
    /// The site first approves exactly `usdtAmount` for this contract, then calls this.
    function buyWithUSDT(uint256 usdtAmount) external;

    /// AIRP sold so far, 18 decimals. The site shows it against the 150,000,000 hard cap.
    function tokensSold() external view returns (uint256);

    /// USD raised so far (USDT 1:1, BNB at the price used in each purchase), 18 decimals.
    function totalRaisedUSD() external view returns (uint256);

    /// Optional, for indexing purchases; the site does not depend on it.
    event TokensPurchased(address indexed buyer, address indexed payToken, uint256 paid, uint256 usdValue, uint256 tokens);
}

// The contract, not the website, must enforce: the $50 minimum and $5,000 maximum per
// wallet (cumulative), the 150,000,000 AIRP hard cap, the start (Jan 1 2027 00:00 UTC+3)
// and the 30-day window, the $0.005 price, a stale-price check on the Chainlink feed,
// and the 25% TGE / 75% four-month vesting.
