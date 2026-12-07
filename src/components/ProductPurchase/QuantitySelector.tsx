'use client';

interface QuantitySelectorProps {
  value: number;
  max: number;
  onChange: (value: number) => void;
  disabled?: boolean;
  /** Form field name, so the value is submitted with the form. */
  name?: string;
}

export const stepButton =
  'inline-flex size-11 items-center justify-center text-lg text-tertiary transition-colors hover:text-primary disabled:opacity-40';

/** −/+ buttons around a number input; the value always stays between 1 and the available stock. */
export const QuantitySelector = ({ value, max, onChange, disabled = false, name }: QuantitySelectorProps) => {
  const clamp = (next: number) => Math.min(Math.max(1, next), Math.max(1, max));

  return (
    <div className="inline-flex items-center rounded-lg border border-input">
      <button
        type="button"
        aria-label="Decrease quantity"
        className={stepButton}
        disabled={disabled || value <= 1}
        onClick={() => onChange(clamp(value - 1))}
      >
        −
      </button>
      <input
        type="number"
        name={name}
        aria-label="Quantity"
        inputMode="numeric"
        min={1}
        max={max}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(clamp(Number(event.target.value) || 1))}
        className="w-12 appearance-none bg-transparent text-center font-semibold"
      />
      <button
        type="button"
        aria-label="Increase quantity"
        className={stepButton}
        disabled={disabled || value >= max}
        onClick={() => onChange(clamp(value + 1))}
      >
        +
      </button>
    </div>
  );
};
