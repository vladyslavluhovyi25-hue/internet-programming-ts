export function Max(maxValue: number) {
    return function (target: any, propertyKey: string) {
        const values = new WeakMap<object, number>();

        const getter = function (this: object) {
            return values.get(this) as number;
        };

        const setter = function (this: object, newValue: number) {
            if (newValue > maxValue) {
                throw new Error(
                    `Помилка валідації! Поле '${propertyKey}' не може бути більшим за ${maxValue}. Передано: ${newValue}`
                );
            }
            values.set(this, newValue);
        };

        Object.defineProperty(target, propertyKey, {
            get: getter,
            set: setter,
            enumerable: true,
            configurable: true
        });
    };
}

export class WarehouseItem {
    public name: string;

    @Max(100)
    public quantity!: number;

    constructor(name: string, quantity: number) {
        this.name = name;
        this.quantity = quantity;
    }
}