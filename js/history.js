
import { getHistory, saveHistory } from "./storage.js";

let history = [];

export function initializeHistory() {
    history = getHistory();
    renderHistory();
}

export function addHistory(expression, result) {

    const entry = {
        id: Date.now(),
        expression,
        result,
        date: new Date().toISOString()
    };

    history.unshift(entry);

    // Keep only the latest 50 calculations
    history = history.slice(0, 50);

    saveHistory(history);
    renderHistory();
}

export function clearHistory() {
    history = [];
    saveHistory(history);
    renderHistory();
}

export function renderHistory() {

    const historyList = document.getElementById("historyList");

    if (history.length === 0) {
        historyList.innerHTML = `
            <div class="empty-history">
                <span>◷</span>
                <p>No calculations yet</p>
                <small>Your calculations will appear here.</small>
            </div>
        `;
        return;
    }

    historyList.replaceChildren();

    history.forEach((entry) => {

        const item = document.createElement("div");
        item.className = "history-item";
        item.dataset.result = entry.result;

        const expression = document.createElement("div");
        expression.className = "history-expression";
        expression.textContent = entry.expression;

        const result = document.createElement("div");
        result.className = "history-result";
        result.textContent = entry.result;

        item.append(expression, result);
        historyList.appendChild(item);
    });
}
