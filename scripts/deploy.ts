import { network } from "hardhat";

const { ethers } = await network.create();

async function main() {
  const employee = await ethers.deployContract("Employee");

  await employee.waitForDeployment();

  console.log("Employee contract deployed to:", await employee.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});