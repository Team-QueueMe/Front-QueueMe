import type { InputHTMLAttributes } from 'react';
import styles from './RadioButton.module.css';

export interface RadioOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface RadioButtonProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  value: string;
  checked?: boolean;
  disabled?: boolean;
}

export function RadioButton({
  label,
  value,
  checked,
  disabled,
  onChange,
  ...props
}: RadioButtonProps) {
  return (
    <button type="button" className={styles.radioButton}>
      <input
        className={styles.input}
        type="radio"
        id={value}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        {...props}
      />
      <label className={styles.label} htmlFor={value}>
        {label}
      </label>
    </button>
  );
}

export interface RadioGroupProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  options: Array<string | RadioOption>;
  value: string;
  onChange: (value: string) => void;
}

export function RadioGroup({
  options,
  value,
  onChange,
  ...props
}: RadioGroupProps) {
  const normalized: RadioOption[] = options.map((option) =>
    typeof option === 'string' ? { label: option, value: option } : option,
  );

  return (
    <div role="radiogroup" className={styles.group}>
      {normalized.map((option) => (
        <RadioButton
          key={option.value}
          label={option.label}
          value={option.value}
          checked={value === option.value}
          disabled={option.disabled}
          onChange={(e) => onChange(e.target.value)}
          {...props}
        />
      ))}
    </div>
  );
}

export default RadioButton;
