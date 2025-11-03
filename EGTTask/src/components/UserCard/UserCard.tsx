import styles from "./UserCard.module.css";
import InputField from "../InputField/InputField";
import Button from "../Button/Button";
import type { User } from "../../types/User";
import { useNavigate } from "react-router-dom";
import {
  validateUserFields,
} from "../../helpers/validateUser";
import EditButton from "../EditButton/EditButton";

interface UserCardProps {
  user: User;
  isExpanded: boolean;
  toggleExpand: () => void;
  editData: User;
  setEditData: React.Dispatch<React.SetStateAction<User>>;
  handleCancel: () => void;
  handleSubmit: () => void;
  isChanged: boolean;
  isValid: boolean;
}

export default function UserCard({
  user,
  isExpanded,
  toggleExpand,
  editData,
  setEditData,
  handleCancel,
  handleSubmit,
  isChanged,
  isValid,
}: UserCardProps) {
  const navigate = useNavigate();
  const invalidFields = validateUserFields(editData);
  const allValid = Object.values(invalidFields).every((v) => !v);

  const handleChange = (field: string, value: string) => {
    const keys = field.split(".");
    setEditData((prev: User) => {
      if (keys.length === 1) {
        return { ...prev, [field]: value };
      } else {
        const [parent, child] = keys;
        const parentKey = parent as keyof User;
        const parentObj = prev[parentKey];

        if (typeof parentObj === "object" && parentObj !== null) {
          return {
            ...prev,
            [parentKey]: {
              ...parentObj,
              [child]: value,
            },
          } as User;
        }

        return prev;
      }
    });
  };

  return (
    <div className={`${styles.main} ${isExpanded ? styles.expanded : ""}`}>
      <div className={styles.header}>
        <span className={styles.name}>{user.name}</span>
        <div className={styles.controlGroup}>
          <Button
            variant="cancel"
            onClick={() => navigate(`/posts/${user.id}`)}
          >
            View Posts
          </Button>
          <EditButton isEditing={isExpanded} onClick={toggleExpand} />
        </div>
      </div>

      {isExpanded && (
        <div className={styles.form}>
          <InputField
            label="Name"
            value={editData.name || ""}
            onChange={(val) => handleChange("name", val)}
            fieldKey="name"
            showError={false}
          />
          <InputField
            label="Username"
            value={editData.username || ""}
            onChange={(val) => handleChange("username", val)}
            fieldKey="username"
            showError={invalidFields["username"]}
            required
          />
          <InputField
            label="Email"
            value={editData.email || ""}
            onChange={(val) => handleChange("email", val)}
            fieldKey="email"
            showError={invalidFields["email"]}
            required
          />
          <InputField
            label="Phone"
            value={editData.phone || ""}
            onChange={(val) => handleChange("phone", val)}
            fieldKey="phone"
            showError={false}
          />
          <InputField
            label="Website"
            value={editData.website || ""}
            onChange={(val) => handleChange("website", val)}
            fieldKey="website"
            showError={false}
          />
          <InputField
            label="Street"
            value={editData.address?.street || ""}
            onChange={(val) => handleChange("address.street", val)}
            fieldKey="address.street"
            showError={invalidFields["address.street"]}
            required
          />
          <InputField
            label="Suite"
            value={editData.address?.suite || ""}
            onChange={(val) => handleChange("address.suite", val)}
            fieldKey="address.suite"
            showError={invalidFields["address.suite"]}
            required
          />
          <InputField
            label="City"
            value={editData.address?.city || ""}
            onChange={(val) => handleChange("address.city", val)}
            fieldKey="address.city"
            showError={invalidFields["address.city"]}
            required
          />
          <InputField
            label="Company Name"
            value={editData.company?.name || ""}
            onChange={(val) => handleChange("company.name", val)}
            fieldKey="company.name"
            showError={false}
          />

          <div className={styles.buttonRow}>
            <Button
              onClick={handleCancel}
              disabled={!isChanged}
              variant="cancel"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!isChanged || !allValid || !isValid}
              variant="submit"
            >
              Submit
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
