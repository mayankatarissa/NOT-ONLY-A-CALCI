
import { initializeCalculator } from "./calculator.js";
import { initializeKeyboard } from "./keyboard.js";
import { initializeSettings } from "./settings.js";

document.addEventListener("DOMContentLoaded", () => {

    // Load saved settings first
    initializeSettings();

    // Then initialize calculator
    initializeCalculator();

    initializeKeyboard();

    console.log("NOT ONLY A CALCI is ready!");

});
