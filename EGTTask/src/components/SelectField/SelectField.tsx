import styles from "./SelectField.module.css";

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
  required?: boolean;
  fieldKey: string;
  showError?: boolean;
  type?: "edit" | "view";
}

export default function SelectField({
  label,
  value,
  onChange,
  options,
  required = false,
  fieldKey,
  showError = false,
  type = "edit",
}: SelectFieldProps) {
  return (
    <div className={styles.fieldWrapper}>
      <label className={styles.label}>
        {label} {required && "*"}
      </label>
      <select
        className={`${styles.input} ${showError ? styles.invalid : ""} ${
          type === "view" ? styles.viewOnly : ""
        }`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={type === "view"}
      >
        {options.map((opt) => (
          <option key={`${fieldKey}-${opt.value}`} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {showError && <div className={styles.error}>This field is required</div>}
    </div>
  );
}
