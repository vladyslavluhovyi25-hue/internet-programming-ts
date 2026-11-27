import { OrderCalculator } from '../src/individualTask/task10_3';

describe('Task 3: Декоратор методу @LogResult', () => {
  let calculator: OrderCalculator;

  beforeEach(() => {
    calculator = new OrderCalculator(100, 20);
  });

  test('повинен логувати назву методу, час виклику та повернуте значення у консоль', () => {
    // Arrange
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    const quantity = 3;
    const discount = 10;
    // Розрахунок: (100 * 3) = 300; -10% = 270; +20% податок = 324

    // Act
    const result = calculator.calculateTotal(quantity, discount);

    // Assert
    expect(result).toBe(324);
    expect(consoleSpy).toHaveBeenCalledTimes(1);

    const logMessage = consoleSpy.mock.calls[0][0];
    const loggedResult = consoleSpy.mock.calls[0][1];

    expect(logMessage).toMatch(/\[LOG \d{1,2}:\d{2}:\d{2}.*\] Метод 'calculateTotal' повернув результат:/);
    expect(loggedResult).toBe(324);

    consoleSpy.mockRestore();
  });

  test('повинен коректно працювати зі значенням знижки за замовчуванням (Edge Case)', () => {
    // Arrange
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

    // Act
    const result = calculator.calculateTotal(2); // 200 + 20% = 240

    // Assert
    expect(result).toBe(240);
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("Метод 'calculateTotal' повернув результат:"),
      240
    );

    consoleSpy.mockRestore();
  });
});