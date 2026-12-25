// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {ERC20Burnable} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import {Ownable, Ownable2Step} from "@openzeppelin/contracts/access/Ownable2Step.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

interface IAggregatorV3 {
    function latestRoundData() external view returns (uint80, int256 answer, uint256, uint256 updatedAt, uint80);
}

/// AIRP presale with built-in vesting.
/// Payments go straight to the project wallet (treasury) and are not refundable.
/// Buying needs the full 150M AIRP to be here already, and the owner has no way to take tokens out.
/// 25% unlocks at the TGE, then four equal parts of 18.75%, one every 30 days.
/// The owner can move the TGE, but never past FINAL_TGE. Claims can never be paused.
contract AirpPresale is Ownable2Step, Pausable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    uint256 public constant HARD_CAP = 150_000_000e18;
    uint256 public constant TOKENS_PER_USD = 200; // $0.005 per AIRP
    uint256 public constant MIN_USD = 50e18;
    uint256 public constant MAX_USD = 5_000e18; // per wallet, cumulative
    uint256 public constant DURATION = 30 days;
    uint256 public constant PERIOD = 30 days;
    uint256 public constant PERIODS = 4;
    uint256 public constant MAX_PRICE_AGE = 1 hours;

    ERC20Burnable public immutable token;
    IERC20 public immutable usdt;
    IAggregatorV3 public immutable bnbUsdFeed; // 8 decimals
    address payable public immutable treasury;
    uint256 public immutable START;
    uint256 public immutable END;
    uint256 public immutable FINAL_TGE;

    uint256 public tgeTime;
    uint256 public tokensSold;
    uint256 public totalRaisedUSD;
    bool public unsoldBurned;
    mapping(address => uint256) public spentUSD;
    mapping(address => uint256) public purchased;
    mapping(address => uint256) public claimed;

    event TokensPurchased(address indexed buyer, address indexed payToken, uint256 paid, uint256 usdValue, uint256 tokens);
    event Claimed(address indexed buyer, uint256 tokens);
    event TgeMoved(uint256 previousTime, uint256 newTime);
    event UnsoldBurned(uint256 tokens);

    error BadConfig();
    error SaleNotOpen();
    error NotFunded();
    error OutsideLimits();
    error HardCapReached();
    error BadPrice();
    error PaymentFailed();
    error NothingToClaim();
    error TgeAlreadyReached();
    error BadTge();
    error SaleNotEnded();
    error AlreadyBurned();

    constructor(
        ERC20Burnable token_, IERC20 usdt_, IAggregatorV3 feed_, address payable treasury_,
        address owner_, uint256 start_, uint256 tge_, uint256 finalTge_
    ) Ownable(owner_) {
        if (address(token_) == address(0) || address(usdt_) == address(0) || address(feed_) == address(0) || treasury_ == address(0)) revert BadConfig();
        if (start_ < block.timestamp || tge_ < start_ + DURATION || finalTge_ < tge_) revert BadConfig();
        token = token_;
        usdt = usdt_;
        bnbUsdFeed = feed_;
        treasury = treasury_;
        START = start_;
        END = start_ + DURATION;
        FINAL_TGE = finalTge_;
        tgeTime = tge_;
    }

    /* ---------------- buying ---------------- */

    function buyWithBNB() external payable nonReentrant {
        uint256 usd = (msg.value * bnbPrice()) / 1e8;
        _record(address(0), msg.value, usd);
        (bool ok,) = treasury.call{value: msg.value}("");
        if (!ok) revert PaymentFailed();
    }

    function buyWithUSDT(uint256 usdtAmount) external nonReentrant {
        _record(address(usdt), usdtAmount, usdtAmount);
        usdt.safeTransferFrom(msg.sender, treasury, usdtAmount);
    }

    function _record(address payToken, uint256 paid, uint256 usd) private whenNotPaused {
        if (block.timestamp < START || block.timestamp >= END) revert SaleNotOpen();
        if (token.balanceOf(address(this)) < HARD_CAP) revert NotFunded();
        uint256 spent = spentUSD[msg.sender] + usd;
        if (usd < MIN_USD || spent > MAX_USD) revert OutsideLimits();
        uint256 amount = usd * TOKENS_PER_USD;
        if (tokensSold + amount > HARD_CAP) revert HardCapReached();
        spentUSD[msg.sender] = spent;
        purchased[msg.sender] += amount;
        tokensSold += amount;
        totalRaisedUSD += usd;
        emit TokensPurchased(msg.sender, payToken, paid, usd, amount);
    }

    /// BNB price in USD, 8 decimals. Reverts when the feed is stale or broken.
    function bnbPrice() public view returns (uint256) {
        (, int256 answer,, uint256 updatedAt,) = bnbUsdFeed.latestRoundData();
        if (answer <= 0 || updatedAt > block.timestamp || block.timestamp - updatedAt > MAX_PRICE_AGE) revert BadPrice();
        return uint256(answer);
    }

    /* ---------------- vesting ---------------- */

    function vestedOf(address buyer) public view returns (uint256) {
        if (block.timestamp < tgeTime) return 0;
        uint256 parts = (block.timestamp - tgeTime) / PERIOD;
        if (parts > PERIODS) parts = PERIODS;
        return (purchased[buyer] * (2_500 + parts * 1_875)) / 10_000;
    }

    function claimable(address buyer) public view returns (uint256) {
        return vestedOf(buyer) - claimed[buyer];
    }

    /// Time of the next unlock, or 0 when everything is unlocked.
    function nextUnlock() external view returns (uint256) {
        if (block.timestamp < tgeTime) return tgeTime;
        uint256 parts = (block.timestamp - tgeTime) / PERIOD;
        return parts >= PERIODS ? 0 : tgeTime + (parts + 1) * PERIOD;
    }

    function claim() external nonReentrant {
        uint256 amount = claimable(msg.sender);
        if (amount == 0) revert NothingToClaim();
        claimed[msg.sender] += amount;
        IERC20(address(token)).safeTransfer(msg.sender, amount);
        emit Claimed(msg.sender, amount);
    }

    /* ---------------- after the sale ---------------- */

    /// Anyone can burn what was not sold once the sale window is over.
    function burnUnsold() external nonReentrant {
        if (block.timestamp < END) revert SaleNotEnded();
        if (unsoldBurned) revert AlreadyBurned();
        unsoldBurned = true;
        uint256 amount = HARD_CAP - tokensSold;
        token.burn(amount);
        emit UnsoldBurned(amount);
    }

    /* ---------------- owner ---------------- */

    /// Moves a TGE that has not happened yet; never before the sale ends or past FINAL_TGE.
    function setTge(uint256 newTime) external onlyOwner {
        if (block.timestamp >= tgeTime) revert TgeAlreadyReached();
        if (newTime < END || newTime < block.timestamp || newTime > FINAL_TGE) revert BadTge();
        emit TgeMoved(tgeTime, newTime);
        tgeTime = newTime;
    }

    /// Stops new purchases only. Claims always stay open.
    function pause() external onlyOwner { _pause(); }
    function unpause() external onlyOwner { _unpause(); }
}
