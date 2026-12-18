

function calc(op) {

    const num1 = document.querySelector("#num1").value;
    const num2 = document.querySelector("#num2").value;

    const result = document.querySelector("#ans");

    if (num1.trim() === "" || num2.trim() === "") {
        result.textContent = "Enter both numbers!";
        return;
    }

    const a = Number(num1);
    const b = Number(num2);

    let res;

    switch (op) {

        case "+":
            res = a + b;
            break;

        case "-":
            res = a - b;
            break;

        case "*":
            res = a * b;
            break;

        case "/":

            if (b === 0) {
                result.textContent = "Cannot divide by zero!";
                return;
            }

            res = a / b;
            break;

        default:
            result.textContent = "Invalid Operation!";
            return;
    }

    result.textContent = Number.isFinite(res)
        ? Number(res.toPrecision(12)).toString()
        : "Result is too large!";

}

function clearCalculator() {

    document.querySelector("#num1").value = "";
    document.querySelector("#num2").value = "";

    document.querySelector("#ans").textContent = "0";

}

