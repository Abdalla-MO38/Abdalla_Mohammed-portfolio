function calculateLoan() { //Ai
  let amount = document.getElementById("amount").value;
  let interest = document.getElementById("interest").value;
  let months = document.getElementById("months").value;

  if (amount === "" || interest === "" || months === "") {
    alert("Please fill all fields");
    return;
  }

  let monthlyInterest = (amount * (interest / 100)) / months;
  let payment = (parseFloat(amount) / months) + monthlyInterest;

  document.getElementById("result").innerText =
    "Monthly Payment: " + payment.toFixed(2);
}
document.getElementById("year").innerText = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Message sent successfully!");
});