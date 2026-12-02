import { test, expect } from "@playwright/test";
import { tradeValue } from "../src/calculations.js";
import { createTrade } from "../src/data/trades.js";

test("a buy adds the commission", () => {
    const trade = createTrade({ side: "buy", quantity: 10, price: 150, commissionPercent: 1 });

    expect(tradeValue(trade)).toBe(1515);
});
