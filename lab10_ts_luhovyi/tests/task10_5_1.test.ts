import { Product } from '../src/individualTask/task10_1';

describe('Task 1: Product (Інкапсуляція та валідація)', () => {
  let product: Product;

  beforeEach(() => {
    product = new Product('prod-001', 1000, 'Клавіатура');
  });

  test('повинен коректно зчитувати readonly поле id та забороняти його зміну на етапі компіляції', () => {
    // Arrange & Act
    const currentId = product.id;

    // @ts-expect-error
    product.id = 'new-id';

    // Assert
    expect(currentId).toBe('prod-001');
  });

  test('повинен успішно встановлювати коректну ціну через сеттер (Happy Path)', () => {
    // Arrange
    const newPrice = 1500;

    // Act
    product.price = newPrice;

    // Assert
    expect(product.price).toBe(1500);
  });

  test('повинен викидати помилку при встановленні ціни <= 0 (Negative Path)', () => {
    // Arrange & Act & Assert
    expect(() => {
      product.price = 0;
    }).toThrow("Ціна не може бути від'ємною або дорівнювати 0");

    expect(() => {
      product.price = -250;
    }).toThrow("Ціна не може бути від'ємною або дорівнювати 0");
    
    expect(product.price).toBe(1000);
  });

  test('повинен коректно зменшувати ціну при валідній знижці (Happy Path)', () => {
    // Arrange
    const discountPercent = 20;

    // Act
    product.applyDiscount(discountPercent);

    // Assert
    expect(product.price).toBe(800);
  });

  test('не повинен змінювати ціну при передачі некоректного відсотка знижки (Edge Cases)', () => {
    // Arrange
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

    // Act
    product.applyDiscount(0);
    product.applyDiscount(-15);
    product.applyDiscount(105);

    // Assert
    expect(product.price).toBe(1000);
    expect(consoleSpy).toHaveBeenCalledTimes(3);
    consoleSpy.mockRestore();
  });
});