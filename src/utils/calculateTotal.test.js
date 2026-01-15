import { describe, it, expect } from "vitest";
import { calculateTotal } from "./calculateTotal";

describe("calculateTotal", () => {
    it("calculates total with tax correctly", () => {
        expect(calculateTotal(100, 0.20)).toBe("120.00");
        expect(calculateTotal(430, 0.16)).toBe("498.80");
})})
