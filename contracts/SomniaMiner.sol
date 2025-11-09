// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SomniaMiner {
    mapping(address => uint256) public mined;

    event Mined(address indexed user, uint256 total);

    function mine() public {
        mined[msg.sender] += 1;
        emit Mined(msg.sender, mined[msg.sender]);
    }

    function getMined(address user) public view returns (uint256) {
        return mined[user];
    }
}
