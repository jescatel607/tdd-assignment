import { test, expect } from "vitest";
import { celsiusToFahrenheit } from "./temperature.js";

test("converts 0 Celsius to 32 Fahrenheit", () => {
  expect(celsiusToFahrenheit(0)).toBe(32);
});

test("converts 100 Celsius to 212 Fahrenheit", () => {
  expect(celsiusToFahrenheit(100)).toBe(212);
});

test("converts negative 40 Celsius to negative 40 Fahrenheit", () => {
  expect(celsiusToFahrenheit(-40)).toBe(-40);
});
