// SPDX-License-Identifier: MIT
pragma solidity ^0.8.39;


contract Employee {
    address public owner;

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Not authorized");
        _;
    }
    
    enum TypeContract{
        CDI,
        CDD,
        STAGE
    }

    //define the data of the contract employee
    struct EmployeeData {
        uint id;
        string nom;
        string prenom;
        string email;
        TypeContract typeContract;
    }

    //create the emplyee dictionary
    mapping(uint => EmployeeData) public employees;
    uint public employeeCount;

    // create the add function of employee
    function addEmployee(
        string memory _nom,
        string memory _prenom,
        string memory _email,
        TypeContract _typeContract
    ) public onlyOwner {
        employeeCount++;

        employees[employeeCount] = EmployeeData(
            employeeCount,
            _nom,
            _prenom,
            _email,
            _typeContract
        );
        emit EmployeeAdded(employeeCount);
    }
    event EmployeeAdded(uint id);

    //add the get employee function
    function getEmployee(uint _id)
    public view 
    returns(uint, string memory, string memory, string memory, TypeContract){
        require(employees[_id].id != 0, "Employee does not exist");
        EmployeeData memory emp = employees[_id];

        return(
            emp.id,
            emp.nom,
            emp.prenom,
            emp.email,
            emp.typeContract
        );
    }

    //add the update function
    function updateEmployee(
        uint _id,
        string memory _nom,
        string memory _prenom,
        string memory _email,
        TypeContract _typeContract
    ) public onlyOwner {
            require(employees[_id].id != 0, "Employee does not exist");

            EmployeeData storage emp = employees[_id];

            emp.nom = _nom;
            emp.prenom = _prenom;
            emp.email = _email;
            emp.typeContract = _typeContract;
            
            emit EmployeeUpdated(_id);
    } event EmployeeUpdated(uint id);


    //add the delete employee function
    function deleteEmployee(uint _id) public onlyOwner {
        require(employees[_id].id != 0, "Employee does not exist");

        delete employees[_id];
        emit EmployeeDeleted(_id);
    } event EmployeeDeleted(uint id);

    //add the get employee count function 
    function getEmployeeCount() public view returns (uint){
        return employeeCount;
    }
}