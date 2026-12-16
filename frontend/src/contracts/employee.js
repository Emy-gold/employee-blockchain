export const CONTRACT_ADDRESS = "0x23820d8309Cb364A0f6131599F444574E553e6eD";

export const CONTRACT_ABI = [
  {
    "inputs": [],
    "name": "employeeCount",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": ["uint256"],
    "name": "getEmployee",
    "outputs": [
      { "internalType": "uint256", "name": "id", "type": "uint256" },
      { "internalType": "string", "name": "nom", "type": "string" },
      { "internalType": "string", "name": "prenom", "type": "string" },
      { "internalType": "string", "name": "email", "type": "string" },
      { "internalType": "enum Employee.TypeContract", "name": "typeContract", "type": "uint8" }
    ],
    "stateMutability": "view",
    "type": "function"
  }
];