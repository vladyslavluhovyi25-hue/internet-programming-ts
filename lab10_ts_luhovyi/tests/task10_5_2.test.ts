import { Delivery, CourierDelivery, PostOfficeDelivery } from '../src/individualTask/task10_2';

describe('Task 2: Delivery (Наслідування та Поліморфізм)', () => {
  let standardCourier: CourierDelivery;
  let expressCourier: CourierDelivery;
  let postOffice: PostOfficeDelivery;

  beforeEach(() => {
    standardCourier = new CourierDelivery(5, false);
    expressCourier = new CourierDelivery(5, true);
    postOffice = new PostOfficeDelivery(10);
  });

  test('повинен коректно розраховувати вартість та термін для звичайної кур’єрської доставки', () => {
    // Arrange: baseTariff(100) + weight(5)*10 + courierFee(20) = 170
    
    // Act
    const cost = standardCourier.calculateCost();
    const days = standardCourier.getEstimatedDays();

    // Assert
    expect(cost).toBe(170);
    expect(days).toBe(3);
  });

  test('повинен коректно розраховувати вартість та термін для експрес-доставки кур’єром', () => {
    // Arrange: baseTariff(100) + weight(5)*10 + courierFee(20) + express(50) = 220

    // Act
    const cost = expressCourier.calculateCost();
    const days = expressCourier.getEstimatedDays();

    // Assert
    expect(cost).toBe(220);
    expect(days).toBe(1);
  });

  test('повинен коректно розраховувати вартість та термін для доставки на відділення', () => {
    // Arrange: baseTariff(50) + weight(10)*5 = 100

    // Act
    const cost = postOffice.calculateCost();
    const days = postOffice.getEstimatedDays();

    // Assert
    expect(cost).toBe(100);
    expect(days).toBe(2);
  });

  test('повинен поліморфно викликати printDeliveryInfo() для масиву типу Delivery[]', () => {
    // Arrange
    const deliveries: Delivery[] = [standardCourier, expressCourier, postOffice];
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

    // Act
    deliveries.forEach((delivery) => delivery.printDeliveryInfo());

    // Assert
    expect(consoleSpy).toHaveBeenCalledTimes(9); // по 3 виклики console.log на кожен з 3 об'єктів
    expect(consoleSpy).toHaveBeenCalledWith("--- Тип доставки: Доставка кур'єром ---");
    expect(consoleSpy).toHaveBeenCalledWith('Вартість: 170.00 грн');
    expect(consoleSpy).toHaveBeenCalledWith('--- Тип доставки: Доставка на відділення ---');
    expect(consoleSpy).toHaveBeenCalledWith('Вартість: 100.00 грн');

    consoleSpy.mockRestore();
  });
});