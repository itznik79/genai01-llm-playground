interface NumberInputProps {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
}

export function NumberInput({
  label,
  value,
  onChange,
  min,
  max,
  step,
}: NumberInputProps) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="flex items-center justify-between font-medium text-slate-600 dark:text-slate-300">
        <span>{label}</span>
        {(min !== undefined || max !== undefined) && (
          <span className="text-xs text-slate-400">
            {min ?? ''}–{max ?? ''}
          </span>
        )}
      </span>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(event) => {
          const next = event.target.valueAsNumber
          onChange(Number.isNaN(next) ? (min ?? 0) : next)
        }}
        className="rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
      />
    </label>
  )
}
