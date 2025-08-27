// connect web3 with metamask
let web3;
let adder;
const contractAddress = "0x73334F1B6dB6072D3dFbfD1bf8105678581baC3c"; 
const contractABI = [
    {
      "inputs": [],
      "stateMutability": "nonpayable",
      "type": "constructor"
    },
    {
      "inputs": [],
      "name": "result",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "a",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "b",
          "type": "uint256"
        }
      ],
      "name": "add",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "getResult",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    }
  ];

window.addEventListener("load", async () => {
  if (window.ethereum) {
    web3 = new Web3(window.ethereum);
    await window.ethereum.request({ method: "eth_requestAccounts" });
    adder = new web3.eth.Contract(contractABI, contractAddress);
    console.log("Contract loaded:", adder);
    getResult();
  } else {
    alert("Please install MetaMask!");
  }
});

async function addNumbers() {
  const accounts = await web3.eth.getAccounts();
  const a = document.getElementById("num1").value;
  const b = document.getElementById("num2").value;

  await adder.methods.add(a, b).send({ from: accounts[0] });
  getResult();
}

async function getResult() {
  const res = await adder.methods.getResult().call();
  document.getElementById("result").innerText = "Result: " + res;
}
