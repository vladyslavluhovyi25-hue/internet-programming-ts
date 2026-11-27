export function LogResult(
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
        const result = originalMethod.apply(this, args);
        const executionTime = new Date().toLocaleTimeString();

        console.log(`[LOG ${executionTime}] Метод '${propertyKey}' повернув результат:`, result);

        return result;
    };

    return descriptor;
}

export class OrderCalculator {
    constructor(
        private basePrice: number,
        private taxRate: number
    ) {}

    @LogResult
    public calculateTotal(quantity: number, discountPercent: number = 0): number {
        const subtotal = this.basePrice * quantity;
        const discount = subtotal * (discountPercent / 100);
        const tax = (subtotal - discount) * (this.taxRate / 100);
        
        return subtotal - discount + tax;
    }
}