
import { saveData, getData } from "./storage.js";

const SETTINGS_KEY = "notOnlyACalci_settings";

const defaultSettings = {
    theme: "dark",
    precision: 12
};

let settings = { ...defaultSettings };

export function initializeSettings() {

    settings = {
        ...defaultSettings,
        ...getData(SETTINGS_KEY, defaultSettings)
    };

    applyTheme();

    const themeToggle = document.getElementById("themeToggle");
    const settingsToggle = document.getElementById("settingsToggle");
    const settingsDialog = document.getElementById("settingsDialog");
    const closeSettings = document.getElementById("closeSettings");
    const precisionSelect = document.getElementById("precision");

    precisionSelect.value = String(settings.precision);

    themeToggle.addEventListener("click", toggleTheme);

    settingsToggle.addEventListener("click", () => {
        settingsDialog.showModal();
    });

    closeSettings.addEventListener("click", () => {
        settingsDialog.close();
    });

    precisionSelect.addEventListener("change", () => {
        settings.precision = Number(precisionSelect.value);
        saveSettings();
    });
}

function toggleTheme() {
    settings.theme = settings.theme === "dark" ? "light" : "dark";

    applyTheme();
    saveSettings();
}

function applyTheme() {
    document.documentElement.dataset.theme = settings.theme;
}

function saveSettings() {
    saveData(SETTINGS_KEY, settings);
}

export function getPrecision() {
    return settings.precision;
}
