export class Money {
    constructor(readonly amount: number, readonly currency: string) {}
}

const m: Money = { amount: 5, currency: "USD" };
console.log(`m instanceof Money: ${m instanceof Money}`);

class Account {
    private pin = "1234";
    #balance = 1000;
}

const a = new Account();
console.log(`a["pin"]: ${a["pin"]}`);
