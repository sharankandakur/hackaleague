// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ExpenseTracker {

    struct Expense {
        string title;
        uint256 amount;
        address user;
        uint256 timestamp;
    }

    mapping(address => Expense[]) private userExpenses;

    function addExpense(string memory _title, uint256 _amount) public {
        userExpenses[msg.sender].push(
            Expense(_title, _amount, msg.sender, block.timestamp)
        );
    }

    function getExpenses() public view returns (Expense[] memory) {
        return userExpenses[msg.sender];
    }
}