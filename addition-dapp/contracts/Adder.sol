// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Adder {
    uint256 public result;

    constructor() {
        result = 0; // initialize with 0
    }

    function add(uint256 a, uint256 b) public {
        result = a + b;
    }

    function getResult() public view returns (uint256) {
        return result;
    }
}
