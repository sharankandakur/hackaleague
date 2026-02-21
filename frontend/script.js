const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
const ABI = [
  "function addExpense(string memory _title, uint _amount)",
  "function getExpenses() view returns (tuple(string title, uint amount, address user, uint timestamp)[])"
];

let provider;
let signer;
let contract;

async function connectWallet() {
  if (window.ethereum) {
    provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    signer = await provider.getSigner();
    contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
    alert("Wallet Connected!");
  } else {
    alert("Install MetaMask!");
  }
}

async function addExpense() {
  const title = document.getElementById("title").value;
  const amount = document.getElementById("amount").value;

  const tx = await contract.addExpense(title, amount);
  await tx.wait();

  alert("Expense Added!");
  loadExpenses();
}

async function loadExpenses() {
    const expenses = await contract.getExpenses();
    const list = document.getElementById("expenseList");

    list.innerHTML = "";

    if (expenses.length === 0) {
        list.innerHTML = "<li>No expenses found</li>";
        return;
    }

    expenses.forEach((expense) => {
        const li = document.createElement("li");

        // Convert timestamp to readable date
        const date = new Date(Number(expense.timestamp) * 1000);
        const formattedDate = date.toLocaleString();

        li.textContent =
            "Title: " + expense.title +
            " | Amount: " + expense.amount + " ETH" +
            " | Date: " + formattedDate;

        list.appendChild(li);
    });
}