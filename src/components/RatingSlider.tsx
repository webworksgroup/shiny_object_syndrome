interface Props {
  label: string
  value: number
  onChange: (v: number) => void
}

export function RatingSlider({ label, value, onChange }: Props) {
  return (
    <label className="flex flex-col gap-1">
      <div className="flex items-center justify-between text-sm">
        <span className="text-white/70">{label}</span>
        <span className="font-mono text-white/90">{value}/5</span>
      </div>
      <input
        type="range"
        min={1}
        max={5}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="accent-violet-400"
      />
    </label>
  )
}
