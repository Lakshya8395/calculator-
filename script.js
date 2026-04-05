let display = document.getElementById("display");

function append(value) {
  if (display.innerText === "0") {
    display.innerText = value;
  } else {
    display.innerText += value;
  }
}

function clearDisplay() {
  display.innerText = "0";

  // clear history also
  let historyList = document.getElementById("history-list");
  if (historyList) {
    historyList.innerHTML = "";
  }
}

function backspace() {
  display.innerText = display.innerText.slice(0, -1) || "0";
}

function calculate() {
  try {
    display.innerText = eval(display.innerText);
  } catch {
    display.innerText = "Error";
  }
}
let isScientific = false;

function toggleScientific() {
  let sci = document.getElementById("scientific");
  let normal = document.getElementById("normal");
  let btn = document.getElementById("toggleBtn");

  if (!isScientific) {
    sci.style.display = "grid";
    normal.style.display = "none";
    btn.innerText = "🔢";
    isScientific = true;
  } else {
    sci.style.display = "none";
    normal.style.display = "grid";
    btn.innerText = "🧪";
    isScientific = false;
  }
}

/* MENU */
function toggleMenu() {
  let menu = document.getElementById("dropdown");
  menu.style.display = menu.style.display === "block" ? "none" : "block";
}

/* SCIENTIFIC TOGGLE */
function toggleScientific() {
  let sci = document.getElementById("scientific");
  let normal = document.getElementById("normal");
  let btn = document.getElementById("toggleBtn");

  if (!isScientific) {
    normal.style.opacity = "0";
    setTimeout(() => {
      normal.style.display = "none";
      sci.style.display = "grid";
      sci.style.opacity = "1";
    }, 200);

    btn.innerText = "🔢";
    isScientific = true;

  } else {
    sci.style.opacity = "0";
    setTimeout(() => {
      sci.style.display = "none";
      normal.style.display = "grid";
      normal.style.opacity = "1";
    }, 200);

    btn.innerText = "🧪";
    isScientific = false;
  }
}
let historyList = document.getElementById("history-list");
function calculate() {
  try {
    let expression = display.innerText;
    let result = eval(expression);

    // add to history
    let item = document.createElement("div");
    item.classList.add("history-item");
    item.innerText = expression + " = " + result;
    historyList.prepend(item);

    display.innerText = result;
  } catch {
    display.innerText = "Error";
  }
}
document.addEventListener("keydown", function(event) {

  if (!isNaN(event.key)) {
    append(event.key);
  }

  else if ("+-*/.%".includes(event.key)) {
    append(event.key);
  }

  else if (event.key === "Enter") {
    calculate();
  }

  else if (event.key === "Backspace") {
    backspace();
  }

  else if (event.key === "Escape") {
    clearDisplay();
  }

});
document.querySelectorAll("button").forEach(button => {
  button.addEventListener("click", function(e) {
    let circle = document.createElement("span");
    circle.classList.add("ripple");

    let x = e.clientX - button.offsetLeft;
    let y = e.clientY - button.offsetTop;

    circle.style.left = x + "px";
    circle.style.top = y + "px";

    this.appendChild(circle);

    setTimeout(() => circle.remove(), 500);
  });
});
function convert() {
  let value = parseFloat(document.getElementById("inputValue").value);
  let from = document.getElementById("fromUnit").value;
  let to = document.getElementById("toUnit").value;

  let result;

  // convert everything to meters first
  let inMeters;
  if (from === "cm") inMeters = value / 100;
  else if (from === "m") inMeters = value;
  else if (from === "km") inMeters = value * 1000;

  // convert meters to target
  if (to === "cm") result = inMeters * 100;
  else if (to === "m") result = inMeters;
  else if (to === "km") result = inMeters / 1000;

  document.getElementById("result").innerText = result;
}
function openConverter(type) {
  document.getElementById("converter-menu").style.display = "none";
  document.getElementById("converter-screen").style.display = "block";

  let from = document.getElementById("fromUnit");
  let to = document.getElementById("toUnit");

  from.innerHTML = "";
  to.innerHTML = "";

  let units = [];

  if (type === "length") {
    units = ["cm", "m", "km"];
  } else if (type === "weight") {
    units = ["g", "kg", "lb"];
  } else if (type === "temp") {
    units = ["C", "F", "K"];
  } else if (type === "speed") {
    units = ["km/h", "m/s"];
  }

  units.forEach(unit => {
    from.innerHTML += `<option>${unit}</option>`;
    to.innerHTML += `<option>${unit}</option>`;
  });
}
function goBack() {
  document.getElementById("converter-menu").style.display = "grid";
  document.getElementById("converter-screen").style.display = "none";
}
