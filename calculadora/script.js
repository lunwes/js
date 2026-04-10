const app = document.getElementById("app");

const calc = document.createElement("div");
calc.className = "calc";

const display = document.createElement("div");
display.className = "display";
display.textContent = "0";

const grid = document.createElement("div");
grid.className = "grid";

calc.appendChild(display);
calc.appendChild(grid);
app.appendChild(calc);

const buttons = [
  { text: "AC", class: "gray" },
  { text: "+/-", class: "gray" },
  { text: "%", class: "gray" },
  { text: "÷", class: "orange" },

  { text: "7" },
  { text: "8" },
  { text: "9" },
  { text: "×", class: "orange" },
  { text: "4" },
  { text: "5" },
  { text: "6" },
  { text: "-", class: "orange" },
  { text: "1" },
  { text: "2" },
  { text: "3" },
  { text: "+", class: "orange" },

  { text: "0", class: "zero" },
  { text: "," },
  { text: "=", class: "orange" },
];

buttons.forEach((btn) => {
  const button = document.createElement("button");
  button.textContent = btn.text;
  if (btn.class) button.classList.add(btn.class);

  button.addEventListener("click", () => handleClick(btn.text));
  grid.appendChild(button);
});

let current = "";
let operator = "";
let previous = "";
let justCalculated = false;

function handleClick(value) {
  if (!isNaN(value)) {
    if (justCalculated) {
      current = "";
      previous = "";
      operator = "";
      justCalculated = false;
    }

    current += value;
    updateDisplay();
  } else if (value === "AC") {
    current = "";
    previous = "";
    operator = "";
    justCalculated = false;
    updateDisplay();
  } else if (value === "+/-") {
    if (current) {
      current = (parseFloat(current) * -1).toString();
      updateDisplay();
    }
  } else if (value === "%") {
    if (current) {
      current = (parseFloat(current) / 100).toString();
      updateDisplay();
    }
  } else if (value === ",") {
    if (!current.includes(".")) {
      current += ".";
      updateDisplay();
    }
  } else if (value === "=") {
    calculate();
    justCalculated = true;
  } else {
    if (justCalculated) {
      previous = current;
      current = "";
      operator = value;
      justCalculated = false;
    } else {
      if (current === "" && previous !== "") {
        operator = value;
      } else {
        operator = value;
        previous = current;
        current = "";
      }
    }

    updateDisplay();
  }
}

function calculate() {
  const a = parseFloat(previous);
  const b = parseFloat(current);

  if (isNaN(a) || isNaN(b)) return;

  let result;

  switch (operator) {
    case "+":
      result = a + b;
      break;
    case "-":
      result = a - b;
      break;
    case "×":
      result = a * b;
      break;
    case "÷":
      result = a / b;
      break;
  }

  current = result.toString();
  operator = "";
  previous = "";
  updateDisplay();
}

function updateDisplay() {
  if (operator && previous !== "") {
    display.textContent = `${previous} ${operator} ${current || ""}`;
  } else {
    display.textContent = current || "0";
  }
}

const style = document.createElement("style");
style.innerHTML = `
      body {
        margin: 0;
        height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        background: #e6e6e6;
        font-family: Arial, sans-serif;
      }

      .calc {
        width: 260px;
        background: #2f2f2f;
        border-radius: 20px;
        padding: 15px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.3);
      }

      .display {
        height: 80px;
        color: white;
        font-size: 48px;
        text-align: right;
        padding: 10px;
        box-sizing: border-box;
      }

      .grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px;
      }

      button {
        height: 55px;
        border: none;
        border-radius: 50%;
        font-size: 18px;
        cursor: pointer;
        color: white;
        background: #505050;
      }

      button.gray {
        background: #8e8e8e;
      }

      button.orange {
        background: #f39c12;
      }

      button.zero {
        grid-column: span 2;
        border-radius: 30px;
        text-align: left;
        padding-left: 20px;
      }
    `;
document.head.appendChild(style);
