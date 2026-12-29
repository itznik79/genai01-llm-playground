import { TextArea } from '../common/TextArea'

interface UserPromptFieldProps {
  value: string
  onChange: (value: string) => void
}

export function UserPromptField({ value, onChange }: UserPromptFieldProps) {
  return (
    <TextArea
      label="User prompt"
      value={value}
      placeholder="Ask anything…"
      className="min-h-32"
      onChange={(event) => onChange(event.target.value)}
    />
  )
}
