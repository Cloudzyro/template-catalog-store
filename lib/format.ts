const money = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

export function formatPrice(value: number) {
  return money.format(value);
}

export function plural(n: number, one: string, many = `${one}s`) {
  return `${n.toLocaleString("en-GB")} ${n === 1 ? one : many}`;
}
