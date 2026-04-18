const transactions = [];
let mode = "";


let balance  = 30000;

document.getElementById("balance").textContent = "₦" + balance.toLocaleString()


function addMoney (){
 openModal();
  mode = "add";
}

function sendMoney(){
    openModal()
     mode ="send"
}
function openModal(){
document.getElementById("modal").style.display = "block";
}

function closeModal(){
    document.getElementById("modal").style.display ="none"
}

function confirm(){
    closeModal();
    let amount = document.getElementById("amount").value;
if (mode === "add"){
  amount = Number(amount);
    balance = balance + amount
    document.getElementById("balance").textContent = "₦" + balance.toLocaleString();
}else{
    amount = Number(amount);
    balance = balance - amount;
    document.getElementById("balance").textContent = "₦" + balance.toLocaleString();
}
    transactions.push({
    desc: document.getElementById("desc").value,
    amount: amount,
    type: mode
})
renderTransactions();
}
function renderTransactions(){
    const txnDiv = document.getElementById("tix-list");
    txnDiv.innerHTML = "";
    transactions.forEach(function(transaction){
        txnDiv.innerHTML += "<p>" + transaction.desc + " - ₦" + transaction.amount + "</p>"
    })
}