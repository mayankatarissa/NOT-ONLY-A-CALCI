
const HISTORY_KEY = "notOnlyACalci_history";

export function saveData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error("Unable to save data:", error);
    }
}

export function getData(key, defaultValue = []) {
    try {
        const storedData = localStorage.getItem(key);

        return storedData
            ? JSON.parse(storedData)
            : defaultValue;

    } catch (error) {
        console.error("Unable to read data:", error);
        return defaultValue;
    }
}

export function saveHistory(history) {
    saveData(HISTORY_KEY, history);
}

export function getHistory() {
    return getData(HISTORY_KEY, []);
}
