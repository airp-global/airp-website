// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {Test} from "forge-std/Test.sol";
import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";
import {AirpToken} from "../src/AirpToken.sol";
import {AirpPresale, IAggregatorV3} from "../src/AirpPresale.sol";
import {AirpVesting, ITge} from "../src/AirpVesting.sol";

contract MockUSDT is ERC20("Tether USD", "USDT") {
    function mint(address to, uint256 v) external { _mint(to, v); }
}
contract MockFeed is IAggregatorV3 {
    int256 public answer = 800e8;
    uint256 public updatedAt;
    function set(int256 a, uint256 t) external { answer = a; updatedAt = t; }
    function latestRoundData() external view returns (uint80, int256, uint256, uint256, uint80) { return (1, answer, 0, updatedAt, 1); }
}
contract Rejects { receive() external payable { revert(); } }

contract PresaleTest is Test {
    uint256 constant START = 1798750800; // 2027-01-01 00:00 UTC+3
    uint256 constant TGE = 1806440400; // 2027-03-31 00:00 UTC+3
    uint256 constant FINAL = 1814302800; // 2027-06-30 00:00 UTC+3
    AirpToken token; MockUSDT usdt; MockFeed feed; AirpPresale sale;
    address payable treasury = payable(makeAddr("treasury"));
    address owner = makeAddr("owner");
    address alice = makeAddr("alice");
    address bob = makeAddr("bob");

    function setUp() public {
        vm.warp(START - 5 days);
        token = new AirpToken(address(this));
        usdt = new MockUSDT();
        feed = new MockFeed();
        sale = _deploy(treasury);
        token.transfer(address(sale), 150_000_000e18);
        _fund(alice); _fund(bob);
        _at(START);
    }
    function _deploy(address payable t) internal returns (AirpPresale) {
        return new AirpPresale(token, usdt, feed, t, owner, START, TGE, FINAL);
    }
    function _fund(address who) internal {
        usdt.mint(who, 1_000_000e18); vm.deal(who, 1_000 ether);
        vm.prank(who); usdt.approve(address(sale), type(uint256).max);
    }
    function _at(uint256 t) internal { vm.warp(t); feed.set(800e8, t); }
    function _usdt(address who, uint256 v) internal { vm.prank(who); sale.buyWithUSDT(v); }

    function test_supplyIsFixed() public view { assertEq(token.totalSupply(), 1_000_000_000e18); }

    function test_usdtGoesStraightToTreasury() public {
        _usdt(alice, 100e18);
        assertEq(usdt.balanceOf(treasury), 100e18);
        assertEq(sale.purchased(alice), 20_000e18);
        assertEq(sale.totalRaisedUSD(), 100e18);
    }
    function test_bnbGoesStraightToTreasury() public {
        vm.prank(alice); sale.buyWithBNB{value: 1 ether}();
        assertEq(treasury.balance, 1 ether);
        assertEq(address(sale).balance, 0);
        assertEq(sale.purchased(alice), 160_000e18);
    }
    function test_window() public {
        _at(START - 1); vm.expectRevert(AirpPresale.SaleNotOpen.selector); _usdt(alice, 50e18);
        _at(START + 30 days - 1); _usdt(alice, 50e18);
        _at(START + 30 days); vm.expectRevert(AirpPresale.SaleNotOpen.selector); _usdt(alice, 50e18);
    }
    function test_limits() public {
        vm.expectRevert(AirpPresale.OutsideLimits.selector); _usdt(alice, 50e18 - 1);
        _usdt(alice, 4_950e18);
        vm.expectRevert(AirpPresale.OutsideLimits.selector); _usdt(alice, 50e18 + 1);
        _usdt(alice, 50e18);
        vm.expectRevert(AirpPresale.OutsideLimits.selector); vm.prank(alice); sale.buyWithBNB{value: 1 ether}();
    }
    function test_hardCap() public {
        for (uint160 i = 1; i <= 150; i++) {
            address a = address(0xA0000 + i); _fund(a); _usdt(a, 5_000e18);
        }
        assertEq(sale.tokensSold(), sale.HARD_CAP());
        vm.expectRevert(AirpPresale.HardCapReached.selector); _usdt(alice, 50e18);
        vm.warp(START + 30 days); sale.burnUnsold();
        assertEq(token.balanceOf(address(sale)), sale.HARD_CAP());
    }
    function test_needsFullFunding() public {
        AirpPresale s = _deployLate();
        vm.prank(alice); usdt.approve(address(s), type(uint256).max);
        _at(START); vm.expectRevert(AirpPresale.NotFunded.selector); vm.prank(alice); s.buyWithUSDT(100e18);
    }
    function _deployLate() internal returns (AirpPresale) { vm.warp(START - 1 days); return _deploy(treasury); }

    function test_priceFeedChecks() public {
        feed.set(800e8, START - 1 hours - 1); vm.expectRevert(AirpPresale.BadPrice.selector); vm.prank(alice); sale.buyWithBNB{value: 1 ether}();
        feed.set(0, START); vm.expectRevert(AirpPresale.BadPrice.selector); vm.prank(alice); sale.buyWithBNB{value: 1 ether}();
        feed.set(-1, START); vm.expectRevert(AirpPresale.BadPrice.selector); vm.prank(alice); sale.buyWithBNB{value: 1 ether}();
        feed.set(800e8, START + 1); vm.expectRevert(AirpPresale.BadPrice.selector); vm.prank(alice); sale.buyWithBNB{value: 1 ether}();
    }
    function test_rejectingTreasuryRevertsWholePurchase() public {
        vm.warp(START - 1 days);
        AirpPresale s = _deploy(payable(address(new Rejects())));
        token.transfer(address(s), 150_000_000e18);
        _at(START); vm.expectRevert(AirpPresale.PaymentFailed.selector); vm.prank(alice); s.buyWithBNB{value: 1 ether}();
        assertEq(s.purchased(alice), 0);
    }
    function test_claimSchedule() public {
        _usdt(alice, 1_000e18); // 200,000 AIRP
        vm.warp(TGE - 1); vm.expectRevert(AirpPresale.NothingToClaim.selector); vm.prank(alice); sale.claim();
        assertEq(sale.nextUnlock(), TGE);
        uint256[5] memory want = [uint256(50_000e18), 87_500e18, 125_000e18, 162_500e18, 200_000e18];
        for (uint256 i; i < 5; i++) {
            vm.warp(TGE + i * 30 days);
            assertEq(sale.nextUnlock(), i == 4 ? 0 : TGE + (i + 1) * 30 days);
            vm.prank(alice); sale.claim();
            assertEq(token.balanceOf(alice), want[i]);
            vm.expectRevert(AirpPresale.NothingToClaim.selector); vm.prank(alice); sale.claim();
        }
        vm.warp(TGE + 900 days); assertEq(sale.claimable(alice), 0);
    }
    function test_claimsWorkWhilePausedAndWithoutOwner() public {
        _usdt(alice, 1_000e18);
        vm.startPrank(owner); sale.pause(); sale.renounceOwnership(); vm.stopPrank();
        vm.expectRevert(Pausable.EnforcedPause.selector); _usdt(bob, 100e18);
        vm.warp(TGE); vm.prank(alice); sale.claim();
        assertEq(token.balanceOf(alice), 50_000e18);
    }
    function test_tgeBounds() public {
        vm.startPrank(owner);
        vm.expectRevert(AirpPresale.BadTge.selector); sale.setTge(FINAL + 1);
        vm.expectRevert(AirpPresale.BadTge.selector); sale.setTge(START + 30 days - 1);
        sale.setTge(FINAL); assertEq(sale.tgeTime(), FINAL);
        vm.warp(FINAL); vm.expectRevert(AirpPresale.TgeAlreadyReached.selector); sale.setTge(FINAL);
        vm.stopPrank();
        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, alice)); vm.prank(alice); sale.setTge(TGE);
    }
    function test_burnAfterFirstClaimsKeepsBuyersWhole() public {
        _usdt(alice, 1_000e18); _usdt(bob, 500e18);
        vm.expectRevert(AirpPresale.SaleNotEnded.selector); sale.burnUnsold();
        vm.warp(TGE); vm.prank(alice); sale.claim();
        sale.burnUnsold();
        vm.expectRevert(AirpPresale.AlreadyBurned.selector); sale.burnUnsold();
        vm.warp(TGE + 120 days);
        vm.prank(alice); sale.claim(); vm.prank(bob); sale.claim();
        assertEq(token.balanceOf(alice), 200_000e18); assertEq(token.balanceOf(bob), 100_000e18);
        assertEq(token.balanceOf(address(sale)), 0);
        assertEq(token.totalSupply(), 1_000_000_000e18 - 150_000_000e18 + 300_000e18);
    }
    function testFuzz_contractAlwaysCoversBuyers(uint256 a, uint256 b, uint256 t, bool burn) public {
        a = bound(a, 50e18, 5_000e18); b = bound(b, 0.0625 ether, 6.25 ether); t = bound(t, 0, 400 days);
        _usdt(alice, a); vm.prank(bob); sale.buyWithBNB{value: b}();
        vm.warp(START + 30 days); if (burn) sale.burnUnsold();
        vm.warp(START + 30 days + t);
        if (sale.claimable(alice) > 0) { vm.prank(alice); sale.claim(); }
        uint256 owed = sale.tokensSold() - sale.claimed(alice) - sale.claimed(bob);
        assertGe(token.balanceOf(address(sale)), owed);
        vm.warp(FINAL + 120 days);
        if (sale.claimable(alice) > 0) { vm.prank(alice); sale.claim(); }
        vm.prank(bob); sale.claim();
        assertEq(token.balanceOf(alice), a * 200); assertEq(token.balanceOf(bob), sale.purchased(bob));
    }
    function test_teamVestingFollowsMovedTge() public {
        address team = makeAddr("team");
        AirpVesting v = new AirpVesting(team, ITge(address(sale)), 180 days, 540 days);
        token.transfer(address(v), 150_000_000e18);
        vm.prank(owner); sale.setTge(FINAL);
        vm.warp(FINAL + 180 days); assertEq(v.releasable(address(token)), 0);
        vm.warp(FINAL + 450 days); assertEq(v.releasable(address(token)), 75_000_000e18);
        vm.warp(FINAL + 720 days); v.release(address(token));
        assertEq(token.balanceOf(team), 150_000_000e18);
    }
}
