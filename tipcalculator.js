export function calculateTip(billAmount, tipPercentage) {
  const tipRate = tipPercentage / 100;

  return billAmount * tipRate;
}
