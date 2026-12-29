import { TextArea } from '../common/TextArea'

interface SystemPromptFieldProps {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
}

export function SystemPromptField({ value, onChange, disabled }: SystemPromptFieldProps) {
  return (
    <TextArea
      label="System prompt (optional)"
      value={value}
      disabled={disabled}
      placeholder={
        disabled
          ? 'This model does not support a system prompt'
          : 'e.g. You are a helpful, concise assistant.'
      }
      onChange={(event) => onChange(event.target.value)}
    />
  )
}
