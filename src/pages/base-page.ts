import type { FakePage } from "../fake-page.js";

export abstract class BasePage {
    protected abstract readonly path: string;

    constructor(protected readonly page: FakePage) {}

    async open(): Promise<void> {
        await this.page.goto(this.path);
    }
}
