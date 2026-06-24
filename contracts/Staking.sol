// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract Staking {

    IERC20 public token;

    mapping(address => uint256) public stakingBalance;

    constructor(address _token) {
        token = IERC20(_token);
    }

    function stakeTokens(uint256 amount) public {

        require(amount > 0, "Amount must be greater than 0");

        token.transferFrom(
            msg.sender,
            address(this),
            amount
        );

        stakingBalance[msg.sender] += amount;
    }

    function unstakeTokens() public {

        uint256 balance = stakingBalance[msg.sender];

        require(balance > 0, "No tokens staked");

        stakingBalance[msg.sender] = 0;

        token.transfer(
            msg.sender,
            balance
        );
    }
}