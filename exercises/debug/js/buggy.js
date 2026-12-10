// Bill Splitter – Part 9 Debug Clinic. Fixed!

const tips = [0, 10, 15, 20];
let selectedTip = 0;

const tipBox = document.querySelector('#tips');
const billInput = document.querySelector('#bill');            // fix 2
const peopleInput = document.querySelector('#people');
const result = document.querySelector('#result');

// Create one button per tip
for (let i = 0; i < tips.length; i++) {                       // fix 3
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'tip-btn';
  button.dataset.tip = tips[i];
  button.textContent = `${tips[i]}%`;
  tipBox.append(button);
}

// Remember which tip was clicked
tipBox.addEventListener('click', (event) => {                 // fix 4
  const clicked = event.target.closest('.tip-btn');
  if (!clicked) return;
  selectedTip = Number(clicked.dataset.tip);
  for (const b of tipBox.querySelectorAll('.tip-btn')) {
    b.classList.toggle('selected', b === clicked);
  }
});

// Round to whole shillings
const round = (x) => Math.round(x);                           // fix 5

const formatKsh = (amount) => `KSh ${amount.toLocaleString('en-KE')}`;

document.querySelector('#split-form').addEventListener('submit', (event) => { // fix 6
  event.preventDefault();                                     // fix 7

  const bill = Number(billInput.value);                       // fix 8
  const people = Number(peopleInput.value);

  if (people < 1) {                                           // fix 9
    result.textContent = 'Please enter at least 1 person.';
    return;
  }

  const total = round(bill + bill * selectedTip / 100);       // fix 10
  const each = round(total / people);

  result.textContent = `Total with ${selectedTip}% tip: ${formatKsh(total)} – each person pays ${formatKsh(each)}`; // fix 11
});