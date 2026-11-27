import { BankAccount } from '../src/task10_1';

describe('Task 1: BankAccount (Інкапсуляція)', () => {
  let account: BankAccount;

  beforeEach(() => {
    account = new BankAccount('UA123456789', 'Олексій', 1000);
  });

  test('повинен коректно повертати початковий баланс через геттер', () => {
    expect(account.balance).toBe(1000);
  });

  test('повинен успішно поповнювати баланс', () => {
    account.deposit(500);
    expect(account.balance).toBe(1500);
  });

  test('не повинен змінювати баланс, якщо сума поповнення <= 0', () => {
    account.deposit(-100);
    expect(account.balance).toBe(1000);
  });

  test('повинен успішно знімати кошти за наявності суми', () => {
    const success = account.withdraw(400);
    expect(success).toBe(true);
    expect(account.balance).toBe(600);
  });

  test('повинен відхиляти зняття, якщо коштів недостатньо', () => {
    const success = account.withdraw(2000);
    expect(success).toBe(false);
    expect(account.balance).toBe(1000);
  });
});
