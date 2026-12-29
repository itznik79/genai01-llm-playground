interface SliderProps {
  label: string
  value: number
  onChange: (value: number) => void
  min: number
  max: number
  step?: number
}

export function Slider({ label, value, onChange, min, max, step = 0.01 }: SliderProps) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="flex items-center justify-between font-medium text-slate-600 dark:text-slate-300">
        <span>{label}</span>
        <span className="text-xs text-slate-400">{value}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(event.target.valueAsNumber)}
        className="accent-indigo-600"
      />
    </label>
  )
}
