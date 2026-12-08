import { test, expect } from "vitest";
import { isEven } from "./isEven.js";

test("return true for an even number", () => {
  expect(isEven(4)).toBe(true);
});

test("returns false for an odd number", () => {
  expect(isEven(7)).toBe(false);
});
