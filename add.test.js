import { test, expect } from "vitest";
import { add } from "./add.js";

test("adds two numbers together", () => {
  expect(add(2, 3)).toBe(5);
});
