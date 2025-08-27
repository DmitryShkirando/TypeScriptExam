/////////Encapsulation

class BankAccount {
  // private - прямое изменение баланса извне невозможно
  private _balance: number = 0;
  // readonly - номер счета нельзя изменить после создания
  public readonly accountNumber: string;

  constructor(accountNumber: string, initialBalance: number = 0) {
    this.accountNumber = accountNumber;
    this._balance = initialBalance;
  }

  // public методы - контролируемый интерфейс для работы с объектом
  public deposit(amount: number): void {
    if (amount <= 0) {
      throw new Error('Deposit amount must be positive');
    }
    this._balance += amount;
    this.logTransaction(`Deposited: $${amount}`);
  }

  public withdraw(amount: number): boolean {
    if (amount <= 0) {
      throw new Error('Withdrawal amount must be positive');
    }
    if (amount > this._balance) {
      this.logTransaction(`Failed withdrawal attempt: $${amount}`);
      return false;
    }
    this._balance -= amount;
    this.logTransaction(`Withdrew: $${amount}`);
    return true;
  }

  // public getter - доступ к данным без возможности изменения
  public get balance(): number {
    return this._balance;
  }

  // private метод - внутренняя реализация, скрытая от внешнего мира
  private logTransaction(message: string): void {
    console.log(`[${this.accountNumber}] ${message}. Balance: $${this._balance}`);
  }
}

// Использование
const account = new BankAccount('ACC123', 100);
account.deposit(50); // OK
// account._balance = 1000;    // ОШИБКА: Property '_balance' is private
// account.accountNumber = "NEW"; // ОШИБКА: Cannot assign to 'accountNumber'
console.log(account.balance); // 150 (через getter)
account.withdraw(200); // false (недостаточно средств)
