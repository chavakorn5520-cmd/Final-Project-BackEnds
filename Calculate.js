const CalApi = "http://localhost:3000";

async function calculateResult() {

    const num1 = document.getElementById("num1").value;
    const num2 = document.getElementById("num2").value;
    const op = document.getElementById("operator").value;

    if (
        num1 === "" ||
        num2 === "" ||
        isNaN(num1) ||
        isNaN(num2)
    ) {
        alert("Please enter valid numbers");
        return;
    }

    

    const response = await fetch(
        `${CalApi}/Calculator?a=${num1}&b=${num2}&op=${op}`
    ).then(res => res.json())

    if (!response.error) {
        document.getElementById("result").innerText =
        `Result : ${response.Result}`;
    } else {
        document.getElementById("result").innerText =
        `Result : ${response.error}`;
    }

}

function clearData() {

    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("result").innerText = "Result :";
}