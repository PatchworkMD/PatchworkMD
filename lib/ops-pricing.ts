export const opsPricing = { pilot: 750, care: 500 } as const;

export const usd = (amount: number) => '$' + amount.toLocaleString('en-US');
