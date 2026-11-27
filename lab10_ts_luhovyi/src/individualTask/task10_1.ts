export class Product {
    readonly id: string;
    private _price: number;
    protected name: string;

    constructor(id: string, price: number, name: string) {
        this.id = id;
        this.name = name;
        this._price = price > 0 ? price : 1;
    }

    get price(): number {
        return this._price;
    }

    set price(value: number) {
        if (value <= 0) {
            throw new Error("Ціна не може бути від'ємною або дорівнювати 0");
        }
        this._price = value;
    }

    public applyDiscount(percent: number): void {
        if (percent <= 0 || percent > 100) {
            console.log("Некоректна знижка");
            return;
        }

        this.price = this._price - (this._price * percent) / 100;
        console.log(`Знижка: ${percent}%. Нова ціна: ${this._price} грн`);
    }

    public viewProduct(): void {
        console.log(`[ID: ${this.id}] | ${this.name} | ${this._price} грн`);
    }
}