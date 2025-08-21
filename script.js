const display = document.getElementById("display");
document.querySelectorAll(".btn").forEach(button => {
    button.addEventListener("click", () => {
        display.value += button.getAttribute("data-value");
    });
});
document.getElementById("equals").addEventListener("click", () => {
    try {
        display.value = eval(display.value) || "";
    } catch {
        alert("Invalid Expression");
    }
});
document.getElementById("clear").addEventListener("click", () => {
    display.value = "";
});
document.getElementById("backspace").addEventListener("click", () => {
    display.value = display.value.slice(0, -1);
});
document.addEventListener("keydown", (event) => {
    if (!isNaN(event.key) || "+-*/.".includes(event.key)) {
        display.value += event.key;
    } else if (event.key === "Enter") {
        try {
            display.value = eval(display.value) || "";
        } catch {
            alert("Invalid Expression");
        }
    } else if (event.key === "Backspace") {
        display.value = display.value.slice(0, -1);
    } else if (event.key.toLowerCase() === "c") {
        display.value = "";
    }
});
