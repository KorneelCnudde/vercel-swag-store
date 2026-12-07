import type { Stock } from '@/lib/swag-store/types';
import { getStockStatus, stockStatusConfig } from './stockStatus';

export const StockIndicator = ({ stock }: { stock: Stock | null }) => {
  const { label, dotClass } = stockStatusConfig[getStockStatus(stock)];

  return (
    <p className="flex items-center gap-2 font-semibold text-tertiary">
      {dotClass && <span aria-hidden="true" className={`size-2.5 rounded-full ${dotClass}`} />}
      {label(stock)}
    </p>
  );
};
