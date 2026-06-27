const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());

function Cal(a, b, op) {

    const numA = Number(a);
    const numB = Number(b);

    if (isNaN(numA) || isNaN(numB)) {
        return { error: "Invalid Numbers" };
    }

    let result;

    switch (op) {
        case "Plus":
            result = numA + numB;
            break;

        case "Minus":
            result = numA - numB;
            break;

        case "Times":
            result = numA * numB;
            break;

        case "Over":
            if (numB === 0) {
                return { error: "Cannot divide by zero" };
            } else {
                result = numA / numB;
            }
            break;
            
        default:
            return { error: "Invalid Operator" };
    }

    return result;
}

app.get("/Calculator", (req, res) => {

    const { a, b, op } = req.query;

    const result = Cal(a, b, op);

    if (result.error) {
        return res.status(404).json({
            error: result.error
        });
    }

    res.json({
        Result: result
    });

});

app.listen(PORT, () => {
    console.log(`Server Running : http://localhost:${PORT}`);
});