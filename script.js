function calculateGST(){

let amount =
parseFloat(document.getElementById("amount").value);

let gstRate =
parseFloat(document.getElementById("gst").value);

if(isNaN(amount) || amount <= 0){

alert("Please enter a valid amount");

return;
}

let gstAmount =
(amount * gstRate) / 100;

let totalAmount =
amount + gstAmount;

let cgst =
gstAmount / 2;

let sgst =
gstAmount / 2;

document.getElementById("gstAmount").innerText =
gstAmount.toFixed(2);

document.getElementById("cgst").innerText =
cgst.toFixed(2);

document.getElementById("sgst").innerText =
sgst.toFixed(2);

document.getElementById("totalAmount").innerText =
totalAmount.toFixed(2);

}

function resetData(){

document.getElementById("amount").value = "";

document.getElementById("gst").value = "18";

document.getElementById("gstAmount").innerText = "0";

document.getElementById("cgst").innerText = "0";

document.getElementById("sgst").innerText = "0";

document.getElementById("totalAmount").innerText = "0";

}