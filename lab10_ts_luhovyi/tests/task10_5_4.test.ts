import { WarehouseItem } from '../src/individualTask/task10_4';

describe('Task 4: Декоратор властивості @Max(100)', () => {
  let item: WarehouseItem;

  beforeEach(() => {
    item = new WarehouseItem('Монітори', 50);
  });

  test('повинен успішно присвоювати кількість товару, що не перевищує maxValue (Happy Path)', () => {
    // Arrange
    const newQuantity = 85;

    // Act
    item.quantity = newQuantity;

    // Assert
    expect(item.quantity).toBe(85);
  });

  test('повинен дозволяти присвоєння граничного значення, рівного maxValue (Edge Case)', () => {
    // Arrange
    const maxAllowedQuantity = 100;

    // Act
    item.quantity = maxAllowedQuantity;

    // Assert
    expect(item.quantity).toBe(100);
  });

  test('повинен викидати точну помилку валідації при перевищенні maxValue (Negative Path)', () => {
    // Arrange
    const invalidQuantity = 150;
    const expectedError = "Помилка валідації! Поле 'quantity' не може бути більшим за 100. Передано: 150";

    // Act & Assert
    expect(() => {
      item.quantity = invalidQuantity;
    }).toThrow(expectedError);

    expect(item.quantity).toBe(50);
  });

  test('повинен викидати помилку при створенні екземпляра з кількістю > maxValue (Negative Path)', () => {
    // Arrange
    const expectedError = "Помилка валідації! Поле 'quantity' не може бути більшим за 100. Передано: 101";

    // Act & Assert
    expect(() => {
      new WarehouseItem('Планшети', 101);
    }).toThrow(expectedError);
  });
});