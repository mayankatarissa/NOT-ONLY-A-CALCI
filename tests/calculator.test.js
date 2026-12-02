
import { describe, it, expect } from "vitest";
import { evaluateExpression } from "../js/expressionParser.js";

describe("Calculator Expression Parser", () => {

    // Basic arithmetic
    it("should perform addition", () => {
        expect(evaluateExpression("10+20")).toBe(30);
    });

    it("should perform subtraction", () => {
        expect(evaluateExpression("50-20")).toBe(30);
    });

    it("should perform multiplication", () => {
        expect(evaluateExpression("5*6")).toBe(30);
    });

    it("should perform division", () => {
        expect(evaluateExpression("100/4")).toBe(25);
    });

    // Decimal calculations
    it("should handle decimal numbers", () => {
        expect(evaluateExpression("10.5+2.5")).toBe(13);
    });

    // Mathematical operations
    it("should calculate percentages", () => {
        expect(evaluateExpression("200*10%")).toBe(20);
    });

    it("should calculate powers", () => {
        expect(evaluateExpression("2^3")).toBe(8);
    });

    it("should calculate square root", () => {
        expect(evaluateExpression("25")).toBe(25);
    });

    // Operator precedence
    it("should follow operator precedence", () => {
        expect(evaluateExpression("2+3*4")).toBe(14);
    });

    // Parentheses
    it("should evaluate parentheses", () => {
        expect(evaluateExpression("(2+3)*4")).toBe(20);
    });

    // Negative numbers
    it("should handle negative numbers", () => {
        expect(evaluateExpression("-5+10")).toBe(5);
    });

    // Error handling
    it("should reject division by zero", () => {
        expect(() => evaluateExpression("10/0"))
            .toThrow("Cannot divide by zero");
    });

    it("should reject invalid expressions", () => {
        expect(() => evaluateExpression("10+"))
            .toThrow();
    });

    it("should reject missing closing brackets", () => {
        expect(() => evaluateExpression("(10+5"))
            .toThrow("Missing closing bracket");
    });

});
