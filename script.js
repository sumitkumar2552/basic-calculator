const display = document.getElementById("display");
let memory = 0;

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculateResult() {
    try {
        if (display.value.includes("/0")) {
            display.value = "Error";
            return;
        }
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

/* Optional Features */
function calculatePercentage() {
    try {
        display.value = eval(display.value) / 100;
    } catch {
        display.value = "Error";
    }
}

function calculateSqrt() {
    try {
        if (eval(display.value) < 0) {
            display.value = "Error";
            return;
        }
        display.value = Math.sqrt(eval(display.value));
    } catch {
        display.value = "Error";
    }
}

/* Memory Functions */
function memoryClear() {
    memory = 0;
}

function memoryRecall() {
    display.value = memory;
}

function memoryAdd() {
    memory += Number(display.value || 0);
}

function memorySubtract() {
    memory -= Number(display.value || 0);
}

/* Keyboard Support */
document.addEventListener("keydown", function (e) {
    if ("0123456789+-*/.".includes(e.key)) {
        appendValue(e.key);
    }
    if (e.key === "Enter") calculateResult();
    if (e.key === "Backspace") display.value = display.value.slice(0, -1);
    if (e.key === "Escape") clearDisplay();
});
