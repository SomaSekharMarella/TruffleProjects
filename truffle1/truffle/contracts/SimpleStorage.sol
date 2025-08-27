// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SimpleStorage {
    uint storedValue; // Stores a number

    // Set a new value
    function set(uint _value) public {
        storedValue = _value;
    }

    // Get the stored value
    function get() public view returns (uint) {
        return storedValue;
    }
}