import { sleep } from "./api.js";

export class FakePage {
    private readonly fields = new Map<string, string>();
    private status = "";

    async goto(path: string): Promise<void> {
        await sleep(50);
        this.fields.clear();
        this.status = "";
        console.log(`   [page] opened ${path}`);
    }

    async fill(label: string, value: string): Promise<void> {
        await sleep(50);
        this.fields.set(label, value);
    }

    async click(button: string): Promise<void> {
        await sleep(50);
        if (button !== "Submit") return;
        const quantity = Number(this.fields.get("Quantity"));
        const symbol = this.fields.get("Symbol") ?? "";
        this.status =
            symbol.trim() === "" ? "Rejected: symbol is required"
            : !(quantity > 0) || !Number.isInteger(quantity) ? "Rejected: invalid quantity"
            : `Accepted: ${this.fields.get("Side")} ${quantity} ${symbol}`;
    }

    async textContent(testId: string): Promise<string> {
        await sleep(50);
        return testId === "status" ? this.status : "";
    }
}
