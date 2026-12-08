import { test, expect } from "vitest";
import { calculateTip } from "./tipcalculator.js";

test("calculates a 15 percent tip on a 100 dollar bill", () => {
  expect(calculateTip(100, 15)).toBe(15);
});

test("calculates a 20 percent tip on a 50 dollar bill", () => {
  expect(calculateTip(50, 20)).toBe(10);
});

test("returns zero when the tip percentage is zero", () => {
  expect(calculateTip(80, 0)).toBe(0);
});
