
export function evaluateExpression(expression) {

    const tokens = expression.match(
        /\d*\.?\d+|[+\-*/^()%]/g
    );

    if (!tokens || tokens.join("") !== expression.replace(/\s/g, "")) {
        throw new Error("Invalid expression");
    }

    let position = 0;

    function current() {
        return tokens[position];
    }

    function consume() {
        return tokens[position++];
    }

    // Addition and subtraction
    function parseExpression() {
        let value = parseTerm();

        while (current() === "+" || current() === "-") {
            const operator = consume();
            const right = parseTerm();

            value = operator === "+"
                ? value + right
                : value - right;
        }

        return value;
    }

    // Multiplication and division
    function parseTerm() {
        let value = parseUnary();

        while (current() === "*" || current() === "/") {
            const operator = consume();
            const right = parseUnary();

            if (operator === "/" && right === 0) {
                throw new Error("Cannot divide by zero");
            }

            value = operator === "*"
                ? value * right
                : value / right;
        }

        return value;
    }

    // Positive and negative numbers
    function parseUnary() {
        if (current() === "+") {
            consume();
            return parseUnary();
        }

        if (current() === "-") {
            consume();
            return -parseUnary();
        }

        return parsePower();
    }

    // Exponents
    function parsePower() {
        const value = parsePostfix();

        if (current() === "^") {
            consume();
            return Math.pow(value, parseUnary());
        }

        return value;
    }

    // Percentage
    function parsePostfix() {
        let value = parsePrimary();

        while (current() === "%") {
            consume();
            value /= 100;
        }

        return value;
    }

    // Numbers and brackets
    function parsePrimary() {
        if (current() === "(") {
            consume();

            const value = parseExpression();

            if (consume() !== ")") {
                throw new Error("Missing closing bracket");
            }

            return value;
        }

        const token = consume();

        if (!token || !/^\d*\.?\d+$/.test(token)) {
            throw new Error("Invalid number");
        }

        return Number(token);
    }

    const result = parseExpression();

    if (position !== tokens.length) {
        throw new Error("Invalid expression");
    }

    if (!Number.isFinite(result)) {
        throw new Error("Result is outside the supported range");
    }

    return result;
}
