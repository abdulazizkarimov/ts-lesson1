export interface PriceSource {
    getPrice(symbol: string): Promise<number>;
}

export class PriceClient implements PriceSource {
    private readonly cache = new Map<string, number>();
    private calls = 0;

    constructor(private readonly fetcher: (symbol: string) => Promise<number>) {}

    get callCount(): number {
        return this.calls;
    }

    async getPrice(symbol: string): Promise<number> {
        const cached = this.cache.get(symbol);
        if (cached !== undefined) {
            return cached;
        }

        this.calls++;
        const price = await this.fetcher(symbol);
        this.cache.set(symbol, price);
        return price;
    }
}
