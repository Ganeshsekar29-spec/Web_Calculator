function press(value) {
    document.getElementById("display").value += value;
}

function calculate() {

    try {
        let expression =
            document.getElementById("display").value;

        if (!expression) return;

        if (!/^[0-9+\-*/.]+$/.test(expression)) {
            throw new Error("Invalid Expression");
        }

        let result = eval(expression);

        if (!Number.isFinite(result)) {
            throw new Error("Cannot divide by zero");
        }

        document.getElementById("display").value = result;

    }
    catch {
        alert("Invalid Expression");
    }
}

function clearDisplay() {
    document.getElementById("display").value = "";
}