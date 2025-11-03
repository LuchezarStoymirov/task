import styles from "./InputField.module.css";

interface InputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  fieldKey: string;
  showError: boolean;
  type?: "edit" | "view";
}

export default function InputField({
  label,
  value,
  onChange,
  required = false,
  showError,
  type = "edit",
  fieldKey,
}: InputFieldProps) {
  return (
    <div className={styles.fieldWrapper}>
      <label className={styles.label} htmlFor={fieldKey}>
        {label} {required && "*"}
      </label>
      <input
        id={fieldKey}
        className={`${styles.input} ${showError ? styles.invalid : ""} ${
          type === "view" ? styles.viewOnly : ""
        }`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        readOnly={type === "view"}
      />
      {showError && <div className={styles.error}>This field is required</div>}
    </div>
  );
}
