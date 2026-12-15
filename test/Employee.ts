import { expect } from "chai";
import {network} from "hardhat";

const { ethers } = await network.create();

describe("Employee", function (){

    it("Should add a new employee", async function () {
        const employee = await ethers.deployContract("Employee");

        await employee.addEmployee(
            "Emy",
            "Gold",
            "emygold@test.com",
            0
        );

        const employeeData = await employee.getEmployee(1);

        expect(employeeData[0]).to.equal(1n);
        expect(employeeData[1]).to.equal("Emy");
        expect(employeeData[2]).to.equal("Gold");
        expect(employeeData[3]).to.equal("emygold@test.com");
        expect(employeeData[4]).to.equal(0n);
    });

    it("Should emit EmployeeAdded when adding an employee", async function () {
        const employee = await ethers.deployContract("Employee");

        await expect(
            employee.addEmployee(
                "Emy",
                "Gold",
                "emygold@test.com",
                0
            )
        ).to.emit(employee, "EmployeeAdded").withArgs(1n);
    });

    it("Should update an existing employee", async function () {
        const employee = await ethers.deployContract("Employee");

        await employee.addEmployee(
            "Emy",
            "Gold",
            "emygold@test.com",
            0
            );

        await employee.updateEmployee(
                1,
                "Iman",
                "Golden",
                "emygold@test.com",
                1
            );

            const employeeData = await employee.getEmployee(1);

            expect(employeeData[1]).to.equal("Iman");
            expect(employeeData[2]).to.equal("Golden");
            expect(employeeData[3]).to.equal("emygold@test.com");
            expect(employeeData[4]).to.equal(1n);
    });

    it("Should delete an existing employee", async function () {
        const employee = await ethers.deployContract("Employee");

        await employee.addEmployee(
            "Emy",
            "Gold",
            "emygold@test.com",
            0
        );

        await employee.deleteEmployee(1);

        await expect(
            employee.getEmployee(1)
        ).to.be.revertedWith("Employee does not exist");
    });

    it("Should return the correct employee count", async function () {
        const employee = await ethers.deployContract("Employee");

        await employee.addEmployee("Smith", "John", "john@example.com", 0);
        await employee.addEmployee("Doe", "Jane", "jane@example.com", 1);

        expect(await employee.getEmployeeCount()).to.equal(2n);     
    });

    it("Should prevent non-owners from adding employees", async function () {
        const [owner, otherAccount] = await ethers.getSigners();

        const employee = await ethers.deployContract("Employee");

        await expect(
            employee.connect(otherAccount).addEmployee(
            "Emy",
            "Gold",
            "emygold@test.com",
            0
            )
        ).to.be.revertedWith("Not authorized");
    });

    it("Should prevent non-owners from updating employees", async function () {
        const [owner, otherAccount] = await ethers.getSigners();

        const employee = await ethers.deployContract("Employee");

        await employee.addEmployee(
            "Emy",
            "Gold",
            "emygold@test.com",
            0
        );

        await expect(
            employee.connect(otherAccount).updateEmployee(
            1,
            "Iman",
            "Golden",
            "emygold@test.com",
            1
            )
        ).to.be.revertedWith("Not authorized");
    });

    it("Should prevent non-owners from deleting employees", async function () {
        const [owner, otherAccount] = await ethers.getSigners();

        const employee = await ethers.deployContract("Employee");

        await employee.addEmployee(
            "Emy",
            "Gold",
            "emygold@test.com",
            0
        );

        await expect(
            employee.connect(otherAccount).deleteEmployee(1)
        ).to.be.revertedWith("Not authorized");
    });
    
    it("Should emit EmployeeUpdated when updating an employee", async function () {
        const employee = await ethers.deployContract("Employee");

        await employee.addEmployee(
            "Smith",
            "John",
            "john@example.com",
            0
        );

        await expect(
            employee.updateEmployee(
            1,
            "Doe",
            "Jane",
            "jane@example.com",
            1
            )
        ).to.emit(employee, "EmployeeUpdated").withArgs(1n);
    });

    it("Should emit EmployeeDeleted when deleting an employee", async function () {
        const employee = await ethers.deployContract("Employee");

        await employee.addEmployee(
            "Smith",
            "John",
            "john@example.com",
            0
        );

        await expect(
            employee.deleteEmployee(1)
        ).to.emit(employee, "EmployeeDeleted").withArgs(1n);
    });
});