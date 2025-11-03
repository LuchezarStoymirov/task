import styles from "./TextAreaField.module.css";

interface TextAreaFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  fieldKey: string;
  showError: boolean;
  type?: "edit" | "view";
  rows?: number;
}

export default function TextAreaField({
  label,
  value,
  onChange,
  required = false,
  showError,
  type = "edit",
  rows = 4,
  fieldKey,
}: TextAreaFieldProps) {
  const isReadOnly = type === "view";

  return (
    <div className={styles.fieldWrapper}>
      <label className={styles.label} htmlFor={fieldKey}>
        {label} {required && "*"}
      </label>
      <textarea
        id={fieldKey}
        className={`${styles.textarea} ${showError ? styles.invalid : ""} ${
          isReadOnly ? styles.viewOnly : ""
        }`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        readOnly={isReadOnly}
        rows={rows}
      />
      {showError && <div className={styles.error}>This field is required</div>}
    </div>
  );
}
