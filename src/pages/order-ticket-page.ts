import type { Side } from "../models/index.js";
import { BasePage } from "./base-page.js";

export class OrderTicketPage extends BasePage {
    protected readonly path = "/order-ticket";

    async placeOrder(order: { symbol: string; side: Side; quantity: number }): Promise<void> {
        await this.page.fill("Symbol", order.symbol);
        await this.page.fill("Side", order.side);
        await this.page.fill("Quantity", String(order.quantity));
        await this.page.click("Submit");
    }

    async statusText(): Promise<string> {
        return this.page.textContent("status");
    }
}
