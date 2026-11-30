import { tradeValue } from "./calculations.js";
import type { Trade } from "./models/index.js";
import { sumBy } from "./utils/collections.js";

export class Portfolio {
    private readonly items: Trade[] = [];

    constructor(readonly name: string) {}

    static fromTrades(name: string, trades: readonly Trade[]): Portfolio {
        const portfolio = new Portfolio(name);
        for (const trade of trades) {
            portfolio.add(trade);
        }
        return portfolio;
    }

    add(trade: Trade): void {
        this.items.push(trade);
    }

    get trades(): readonly Trade[] {
        return this.items;
    }

    get totalValue(): number {
        return sumBy(this.items, tradeValue);
    }

    get activeTrades(): readonly Trade[] {
        return this.items.filter((trade) => trade.canceledAt === null);
    }
}
