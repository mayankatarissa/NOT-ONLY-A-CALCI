
import { evaluateExpression } from "./expressionParser.js";
import { getPrecision } from "./settings.js";
import {
    initializeHistory,
    addHistory,
    clearHistory
} from "./history.js";

export function initializeCalculator() {

    // 1. Get HTML elements
    const expressionDisplay = document.getElementById("expression");
    const resultDisplay = document.getElementById("result");
    const errorDisplay = document.getElementById("errorMessage");

    const calculator = document.querySelector(".calculator-panel");

    const historyList = document.getElementById("historyList");
    const clearHistoryButton = document.getElementById("clearHistory");

    // 2. Calculator state
    let currentExpression = "";
    let justCalculated = false;

    // 3. Initialize calculation history
    initializeHistory();

    // 4. Update expression display
    function updateDisplay() {
        expressionDisplay.textContent = currentExpression || "0";
    }

    // 5. Show error message
    function showError(message) {
        errorDisplay.textContent = message;
    }

    // 6. Clear error message
    function clearError() {
        errorDisplay.textContent = "";
    }

    // 7. Perform calculation
    function calculate() {

        try {

            const originalExpression = currentExpression;

            const result = evaluateExpression(currentExpression);

            // Format result
            const formattedResult = Number(
                result.toPrecision(getPrecision())
            );

            // Display result
            resultDisplay.textContent = formattedResult.toString();

            // Save calculation in history
            addHistory(
                originalExpression,
                formattedResult
            );

            justCalculated = true;

            clearError();

            return formattedResult;

        } catch (error) {

            showError(error.message);

            return null;
        }
    }

    // 8. Handle calculator button clicks
    calculator.addEventListener("click", (event) => {

        const button = event.target.closest("button");

        if (!button) return;

        const value = button.dataset.value;
        const action = button.dataset.action;

        clearError();

        // Number and operator input
        if (value !== undefined) {

            if (justCalculated) {

                if (/[0-9.]/.test(value)) {

                    currentExpression = "";
                    resultDisplay.textContent = "0";

                }

                justCalculated = false;
            }

            currentExpression += value;
        }

        // Clear everything
        else if (action === "clear") {

            currentExpression = "";
            resultDisplay.textContent = "0";

            justCalculated = false;
        }

        // Delete last character
        else if (action === "delete") {

            currentExpression = currentExpression.slice(0, -1);

            justCalculated = false;
        }

        // Clear current entry
        else if (action === "clear-entry") {

            currentExpression = currentExpression.replace(
                /(\d*\.?\d+|\))$/,
                ""
            );

            justCalculated = false;
        }

        // Calculate result
        else if (action === "calculate") {

            if (currentExpression) {

                calculate();
                updateDisplay();

                return;
            }
        }

        // Square
        else if (action === "square") {

            if (currentExpression) {

                currentExpression = `(${currentExpression})^2`;

                justCalculated = false;
            }
        }

        // Square root
        else if (action === "sqrt") {

            if (currentExpression) {

                try {

                    const value = evaluateExpression(currentExpression);

                    if (value < 0) {
                        throw new Error(
                            "Cannot calculate square root of a negative number"
                        );
                    }

                    currentExpression = String(Math.sqrt(value));

                } catch (error) {

                    showError(error.message);

                    return;
                }

                justCalculated = false;
            }
        }

        // Power
        else if (action === "power") {

            currentExpression += "^";

            justCalculated = false;
        }

        // Percentage
        else if (action === "percentage") {

            currentExpression += "%";

            justCalculated = false;
        }

        // Positive / Negative
        else if (action === "sign") {

            if (currentExpression) {

                currentExpression = `-(${currentExpression})`;
            }

            justCalculated = false;
        }

        // Left bracket
        else if (action === "leftParen") {

            currentExpression += "(";

            justCalculated = false;
        }

        // Right bracket
        else if (action === "rightParen") {

            currentExpression += ")";

            justCalculated = false;
        }

        updateDisplay();
    });

    // 9. Clear all calculation history
    clearHistoryButton.addEventListener("click", () => {

        clearHistory();
    });

    // 10. Reuse previous calculation result
    historyList.addEventListener("click", (event) => {

        const item = event.target.closest(".history-item");

        if (!item) return;

        currentExpression = String(item.dataset.result);

        resultDisplay.textContent = currentExpression;

        expressionDisplay.textContent = currentExpression;

        justCalculated = true;

        clearError();
    });

    console.log("Calculator initialized successfully!");
}
