
export function initializeKeyboard() {

    document.addEventListener("keydown", (event) => {

        // Ignore keyboard events inside input fields
        if (
            event.target.tagName === "INPUT" ||
            event.target.tagName === "SELECT" ||
            event.target.tagName === "TEXTAREA"
        ) {
            return;
        }

        const key = event.key;

        let selector = null;

        // Numbers and mathematical operators
        if (/^[0-9.+\-*/%^()]$/.test(key)) {

            selector = `[data-value="${key}"]`;

            // Parentheses use data-action
            if (key === "(") selector = '[data-action="leftParen"]';
            if (key === ")") selector = '[data-action="rightParen"]';
        }

        // Enter = Calculate
        else if (key === "Enter" || key === "=") {
            selector = '[data-action="calculate"]';
        }

        // Backspace = Delete
        else if (key === "Backspace") {
            selector = '[data-action="delete"]';
        }

        // Escape = Clear
        else if (key === "Escape") {
            selector = '[data-action="clear"]';
        }

        if (selector) {

            const button = document.querySelector(
                `.calculator-panel ${selector}`
            );

            if (button) {
                event.preventDefault();
                button.click();
            }
        }
    });
}
