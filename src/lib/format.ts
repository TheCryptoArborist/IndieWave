export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

export function formatVibe(value: number | string) {
  const numeric = typeof value === "string" ? Number(value) : value;
  return `${new Intl.NumberFormat("en-US").format(numeric)} VIBE`;
}

export function shortenAddress(address: string, chars = 6) {
  if (!address) return "Not connected";
  return `${address.slice(0, chars)}...${address.slice(-4)}`;
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(date));
}
