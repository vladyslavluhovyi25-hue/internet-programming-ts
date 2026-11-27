function LogExecutionTime(
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
        console.log(`[LOG] Початок виконання методу '${propertyKey}' з аргументами:`, args);
        const start = performance.now();

        const result = originalMethod.apply(this, args);

        const end = performance.now();
        console.log(`[LOG] Метод '${propertyKey}' виконано за ${(end - start).toFixed(3)} мс`);
        return result;
    };

    return descriptor;
}

export class DataProcessor {
    @LogExecutionTime
    public processHeavyData(count: number): number {
        let sum = 0;
        for (let i = 0; i < count; i++) {
            sum += Math.sqrt(i);
        }
        return sum;
    }
}

const processor = new DataProcessor();
processor.processHeavyData(5000000);