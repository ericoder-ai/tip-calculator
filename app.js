// JavaScript makes the page interactive.

// 1. Find the HTML elements we need, by their id="..."
const billInput = document.getElementById('bill');
const tipInput = document.getElementById('tip');
const peopleInput = document.getElementById('people');
const tipLabel = document.getElementById('tip-label');
const tipEach = document.getElementById('tip-each');
const totalEach = document.getElementById('total-each');

// 2. A function that does the math and updates the page
function calculate() {
  const bill = Math.max(0, Number(billInput.value) || 0); // "|| 0" means: use 0 if empty. Math.max stops negatives
  const tipPercent = Number(tipInput.value);
  const people = Math.max(1, Math.floor(Number(peopleInput.value)) || 1); // whole people only, at least 1

  const tipTotal = bill * (tipPercent / 100);
  const grandTotal = bill + tipTotal;

  tipLabel.textContent = tipPercent;
  tipEach.textContent = '$' + (tipTotal / people).toFixed(2);
  totalEach.textContent = '$' + (grandTotal / people).toFixed(2);
}

// 3. Run calculate() every time any input changes
billInput.addEventListener('input', calculate);
tipInput.addEventListener('input', calculate);
peopleInput.addEventListener('input', calculate);

calculate(); // run once at start
