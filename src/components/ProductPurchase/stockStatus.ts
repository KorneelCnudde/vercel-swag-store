import type { Stock } from '@/lib/swag-store/types';

/** Every state the stock indicator can show. */
export const StockStatus = {
  InStock: 'in-stock',
  LowStock: 'low-stock',
  OutOfStock: 'out-of-stock',
  Unavailable: 'unavailable',
} as const;

export type StockStatus = (typeof StockStatus)[keyof typeof StockStatus];

interface StockStatusConfig {
  label: (stock: Stock | null) => string;
  /** Dot colour: green while it can be bought, red when it can't, none when unknown. */
  dotClass?: string;
}

/** Label and colour per status: add or change a state here and the indicator follows. */
export const stockStatusConfig: Record<StockStatus, StockStatusConfig> = {
  [StockStatus.InStock]: { label: () => 'In stock', dotClass: 'bg-primary' },
  [StockStatus.LowStock]: { label: (stock) => `Only ${stock?.stock} left`, dotClass: 'bg-primary' },
  [StockStatus.OutOfStock]: { label: () => 'Out of stock', dotClass: 'bg-error' },
  [StockStatus.Unavailable]: { label: () => 'Stock unavailable' },
};

/** Maps the API's stock to a status; the API sets `lowStock` for 1–5 items left. */
export const getStockStatus = (stock: Stock | null): StockStatus => {
  if (!stock) return StockStatus.Unavailable;
  if (!stock.inStock) return StockStatus.OutOfStock;
  return stock.lowStock ? StockStatus.LowStock : StockStatus.InStock;
};
