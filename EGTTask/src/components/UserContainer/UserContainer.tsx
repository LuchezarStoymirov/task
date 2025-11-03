import { useState, useEffect } from "react";
import styles from "./UserContainer.module.css";
import InputField from "../InputField/InputField";
import Button from "../Button/Button";
import type { User } from "../../types/User";
import getInitials from "../../helpers/getInitials";
import { validateUserFields } from "../../helpers/validateUser";
import getColorForUser from "../../helpers/getColorForUser";
import EditButton from "../EditButton/EditButton";

interface Props {
  editUser: User;
  onSubmit: (updatedUser: User) => void;
}

export default function UserContainer({ editUser, onSubmit }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<User>(editUser);
  const [originalData, setOriginalData] = useState<User>(editUser);

  useEffect(() => {
    setEditData(editUser);
    setOriginalData(editUser);
  }, [editUser]);

  const invalidFields = validateUserFields(editData);
  const allValid = Object.values(invalidFields).every((v) => !v);
  const isChanged = JSON.stringify(editData) !== JSON.stringify(originalData);

  const handleChange = (field: string, value: string) => {
    const keys = field.split(".");
    setEditData((prev: User) => {
      if (keys.length === 1) {
        return { ...prev, [field]: value };
      } else {
        const [parent, child] = keys;
        const parentKey = parent as keyof User;
        const parentValue = prev[parentKey];
        const safeParent =
          typeof parentValue === "object" && parentValue !== null
            ? parentValue
            : {};

        return {
          ...prev,
          [parentKey]: {
            ...safeParent,
            [child]: value,
          },
        };
      }
    });
  };

  const handleCancel = () => {
    setEditData(originalData);
  };

  const handleSubmit = () => {
    onSubmit(editData);
    setOriginalData(editData);
    setIsEditing(false);
  };

  const toggleEdit = () => {
    setIsEditing((prev) => !prev);
    if (!isEditing) {
      setEditData(originalData);
    }
  };

  return (
    <div className={styles.main}>
      <div className={styles.header}>
        <div
          className={styles.userIcon}
          style={{ backgroundColor: getColorForUser(editUser.name) }}
        >
          {getInitials(editUser.name)}
        </div>
        <EditButton isEditing={isEditing} onClick={toggleEdit} />
      </div>

      <div className={styles.form}>
        <InputField
          label="Name"
          value={editData.name}
          onChange={(val) => handleChange("name", val)}
          fieldKey="name"
          showError={false}
          type={isEditing ? "edit" : "view"}
        />
        <InputField
          label="Username"
          value={editData.username}
          onChange={(val) => handleChange("username", val)}
          fieldKey="username"
          showError={invalidFields["username"]}
          required
          type={isEditing ? "edit" : "view"}
        />
        <InputField
          label="Email"
          value={editData.email}
          onChange={(val) => handleChange("email", val)}
          fieldKey="email"
          showError={invalidFields["email"]}
          required
          type={isEditing ? "edit" : "view"}
        />
        <InputField
          label="Phone"
          value={editData.phone || ""}
          onChange={(val) => handleChange("phone", val)}
          fieldKey="phone"
          showError={false}
          type={isEditing ? "edit" : "view"}
        />
        <InputField
          label="Website"
          value={editData.website || ""}
          onChange={(val) => handleChange("website", val)}
          fieldKey="website"
          showError={false}
          type={isEditing ? "edit" : "view"}
        />
        <InputField
          label="Street"
          value={editData.address?.street || ""}
          onChange={(val) => handleChange("address.street", val)}
          fieldKey="address.street"
          showError={invalidFields["address.street"]}
          required
          type={isEditing ? "edit" : "view"}
        />
        <InputField
          label="Suite"
          value={editData.address?.suite || ""}
          onChange={(val) => handleChange("address.suite", val)}
          fieldKey="address.suite"
          showError={invalidFields["address.suite"]}
          required
          type={isEditing ? "edit" : "view"}
        />
        <InputField
          label="City"
          value={editData.address?.city || ""}
          onChange={(val) => handleChange("address.city", val)}
          fieldKey="address.city"
          showError={invalidFields["address.city"]}
          required
          type={isEditing ? "edit" : "view"}
        />
        <InputField
          label="Company Name"
          value={editData.company?.name || ""}
          onChange={(val) => handleChange("company.name", val)}
          fieldKey="company.name"
          showError={false}
          type={isEditing ? "edit" : "view"}
        />

        {isEditing && (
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
              disabled={!isChanged || !allValid}
              variant="submit"
            >
              Submit
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
