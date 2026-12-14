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
}