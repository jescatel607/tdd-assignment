export function celsiusToFahrenheit(celsius) {
  const conversionRatio = 9 / 5;
  const offset = 32;

  return celsius * conversionRatio + offset;
}
