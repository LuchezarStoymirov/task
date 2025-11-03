import styles from './EditButton.module.css';

interface Props {
  isEditing: boolean;
  onClick: () => void;
  variant?: "default" | "square";
}

export default function EditButton({ isEditing, onClick, variant = "default" }: Props) {
  let iconSrc = "";

  if (isEditing) {
    iconSrc = "/check-solid-full.svg";
  } else {
    iconSrc =
      variant === "square"
        ? "/pen-to-square-solid-full.svg"
        : "/user-pen-solid-full.svg";
  }

  return (
    <button onClick={onClick} className={styles.main}>
      <img
        src={iconSrc}
        alt={isEditing ? "Finish editing" : "Edit"}
        className={styles.icon}
      />
    </button>
  );
}
