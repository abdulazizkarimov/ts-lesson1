export class TradeValidationError extends Error {
    constructor(readonly tradeId: string, readonly problems: string[]) {
        super(`Trade ${tradeId} is invalid: ${problems.join("; ")}`);
        this.name = "TradeValidationError";
    }
}
