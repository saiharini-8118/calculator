let display = document.getElementById("display");

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {

  try {
    display.value = eval(display.value);
  }

  catch(error) {
    display.value = "Error";
  }
}

function squareNumber() {

  try {
    let number = eval(display.value);
    display.value = number * number;
  }

  catch(error) {
    display.value = "Error";
  }
}