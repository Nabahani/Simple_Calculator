const buttons = document.querySelectorAll("button");
const display = document.getElementById("display");

for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", () => {
        const buttonValue = buttons[i].textContent;
        if (buttonValue === "C") {
            clearAll();
        } else if (buttonValue === "Del") {
            deleteLastEl();
        } else if (buttonValue === "=") {
            calculate();
        } else {
            appendEl(buttonValue);
        }
    })
}

function clearAll() {
    display.value = "";
}

function deleteLastEl() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}

function appendEl(x) {
    display.value += x;
}