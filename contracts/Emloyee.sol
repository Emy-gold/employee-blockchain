// SPDX-License-Identifier: MIT
pragma solidity ^0.8.39;


contract Employee {
    
    
    enum TypeContract{
        CDI,
        CDD,
        STAGE
    }

    struct EmployeeData {
        uint id;
        string nom;
        string prenom;
        string email;
        TypeContract typeContract;
    }

    mapping(uint => EmployeeData) public employees;
    uint public employeeCount;

    function addEmployee(
        string memory _nom,
        string memory _prenom,
        string memory _email,
        TypeContract _typeContract
    ) public {
        employeeCount++;

        employees[employeeCount] = EmployeeData(
            employeeCount,
            _nom,
            _prenom,
            _email,
            _typeContract
        );
    }

}