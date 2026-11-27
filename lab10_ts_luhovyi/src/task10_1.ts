export class BankAccount {
    public readonly accountNumber: string;
    private _balance: number;
    protected holderName: string;

    constructor(accountNumber: string, holderName: string, initialBalance: number) {
        this.accountNumber = accountNumber;
        this.holderName = holderName;
        this._balance = initialBalance > 0 ? initialBalance : 0;
    }

    get balance(): number {
        return this._balance;
    }

    public deposit(amount: number): void {
        if (amount <= 0) {
            console.log("Сума поповнення повинна бути більшою за 0");
            return;
        }
        this._balance += amount;
        console.log(`[${this.accountNumber}] Поповнено на ${amount} UAH. Поточний баланс: ${this._balance} UAH`);
    }

    public withdraw(amount: number): boolean {
        if (amount > this._balance) {
            console.log(`[${this.accountNumber}] Недостатньо коштів на рахунку!`);
            return false;
        }
        this._balance -= amount;
        console.log(`[${this.accountNumber}] Знято ${amount} UAH. Залишок: ${this._balance} UAH`);
        return true;
    }
}

const myAccount = new BankAccount("UA123456789", "Олексій", 1000);
myAccount.deposit(500);
myAccount.withdraw(2000);
myAccount.withdraw(300);
console.log(`Загальний баланс: ${myAccount.balance} UAH`);