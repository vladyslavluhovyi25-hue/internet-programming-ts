import { DataProcessor } from '../src/task10_3';

describe('Task 3: @LogExecutionTime (Декоратор методу)', () => {
  let consoleSpy: jest.SpyInstance;

  beforeEach(() => {
    consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleSpy.mockRestore();
  });

  test('метод розраховує правильний результат і викликає логування', () => {
    const processor = new DataProcessor();
    const result = processor.processHeavyData(10);

    expect(result).toBeGreaterThan(0);

    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("[LOG] Початок виконання методу 'processHeavyData'"),
      expect.anything()
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("[LOG] Метод 'processHeavyData' виконано за")
    );
  });
});