export abstract class Delivery {
    constructor(
        public name: string,
        public baseTariff: number,
        public pricePerKG: number,
    ) {}

    abstract calculateCost(): number;
    abstract getEstimatedDays(): number;

    public printDeliveryInfo(): void {
        console.log(`--- Тип доставки: ${this.name} ---`);
        console.log(`Вартість: ${this.calculateCost().toFixed(2)} грн`);
        console.log(`Час прибуття: ${this.getEstimatedDays()} дні`);
    }
}

export class CourierDelivery extends Delivery {
    private courierFee = 20;
    constructor(
        public weight: number,
        public isExpress: boolean = false,
    ) {
        super("Доставка кур'єром", 100, 10);
    }

    calculateCost(): number {
        return this.baseTariff 
            + (this.weight * this.pricePerKG) 
            + this.courierFee 
            + (this.isExpress ? 50 : 0);
    }

    getEstimatedDays(): number {
        return this.isExpress ? 1 : 3;
    }
}

export class PostOfficeDelivery extends Delivery {
    constructor(public weight: number) {
        super('Доставка на відділення', 50, 5);
    }

    calculateCost(): number {
        return this.baseTariff + (this.weight * this.pricePerKG);
    }

    getEstimatedDays(): number {
        return 2;
    }
}