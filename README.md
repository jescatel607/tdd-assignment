# tdd-assignment

JavaScript Test-Driven Development using Vitest

# Test-Driven Development (TDD)

## What is TDD?

TDD stands for Test-Driven Development. It is a programming method where tests are written before the actual code. It helps developers catch errors early and make sure their code works correctly.

## What is Unit Testing?

Unit testing is the process of testing small, individual pieces of code to make sure they work as expected.

## What is Vitest?

Vitest is a JavaScript testing framework that allows developers to write and run automated tests.

## Red-Green-Refactor Cycle

- Red: Write a test and watch it fail.
- Green: Write enough code to make the test pass.
- Refactor: Improve the code without changing its functionality.

## Example 1: Adding Two Numbers

Files: add.js and add.test.js

Purpose: Test whether a function correctly adds two numbers together.

- Input: 2 and 3
- Expected result: 5
- Actual result: 5
- Status: Passed

### TDD Process

1. Red: I wrote a test before creating the addition function. The test failed.
2. Green: I created the addition function, and the test passed.
3. Refactor: I changed the parameter names to make the code easier to understand. The test still passed.

## Example 2: Checking Even Numbers

Files: isEven.js and isEven.test.js

Purpose: Test whether a function correctly determines if a number is even or odd.

### Test Results

| Input | Expected Result | Actual Result | Status |
| ----- | --------------- | ------------- | ------ |
| 4     | true            | true          | Passed |
| 7     | false           | false         | Passed |

### TDD Process

1. Red: I wrote two tests before creating the isEven function. Both tests failed.
2. Green: I created the function using the remainder operator (%). Both tests passed.
3. Refactor: I changed the equality operator from == to ===. Both tests still passed.

### What I Learned

I learned how to test Boolean values using Vitest. I also learned how the remainder operator determines whether a number is even or odd and the difference between equality and strict equality in JavaScript.

## Example 3: Temperature Conversion

Files: temperature.js and temperature.test.js

Purpose: Test whether a function correctly converts Celsius to Fahrenheit.

### Test Results

| Input (Celsius) | Expected Result | Actual Result | Status |
| --------------- | --------------- | ------------- | ------ |
| 0               | 32              | 32            | Passed |
| 100             | 212             | 212           | Passed |
| -40             | -40             | -40           | Passed |

### TDD Process

1. Red: I wrote three temperature conversion tests before creating the function. All three tests failed.
2. Green: I created the function using the Celsius to Fahrenheit formula. All three tests passed.
3. Refactor: I created descriptive constants to make the formula easier to understand. All three tests still passed.

### What I Learned

I learned how to test mathematical formulas using Vitest. I also learned the importance of testing different inputs, including positive numbers, negative numbers, and zero.

## Example 4: Restaurant Tip Calculator (Unique Test)

Files: tipcalculator.js and tipcalculator.test.js

Purpose: Test whether a function correctly calculates a restaurant tip based on the bill amount and tip percentage.

### Test Results

| Bill Amount | Tip Percentage | Expected Result | Actual Result | Status |
| ----------- | -------------- | --------------- | ------------- | ------ |
| $100        | 15%            | $15             | $15           | Passed |
| $50         | 20%            | $10             | $10           | Passed |
| $80         | 0%             | $0              | $0            | Passed |

### TDD Process

1. Red: I wrote three tests before creating the tip calculator function. All three tests failed.
2. Green: I created the function to calculate the tip using the bill amount and tip percentage. All three tests passed.
3. Refactor: I created a variable called tipRate to make the code easier to read and understand. All three tests still passed.

### What I Learned

I learned how to calculate percentages using JavaScript and test a real-world application. I also learned how to test an edge case by using a zero percent tip.
