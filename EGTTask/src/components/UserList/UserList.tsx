import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchUsers,
  updateUserOnServer,
} from "../../app/features/users/usersSlice";
import type { RootState, AppDispatch } from "../../app/store";
import UserCard from "../UserCard/UserCard";
import Spinner from "../Spinner/Spinner";
import styles from "./UserList.module.css";
import type { User } from "../../types/User";

export default function UserList() {
  const dispatch = useDispatch<AppDispatch>();
  const users = useSelector((state: RootState) => state.users.users);
  const status = useSelector((state: RootState) => state.users.status);

  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [editData, setEditData] = useState<User>({} as User);
  const [originalData, setOriginalData] = useState<User>({} as User);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const toggleExpand = (user: User) => {
    if (expandedId === user.id) {
      setExpandedId(null);
    } else {
      setExpandedId(user.id);
      setEditData(user);
      setOriginalData(user);
    }
  };

  const isChanged = JSON.stringify(editData) !== JSON.stringify(originalData);

  const isValid = () => {
    return Boolean(
      editData.username &&
        editData.email &&
        editData.address?.street &&
        editData.address?.suite &&
        editData.address?.city
    );
  };

  const handleCancel = () => {
    setEditData(originalData);
  };

  const handleSubmit = () => {
    if (!isValid()) return;
    dispatch(updateUserOnServer(editData));
    setOriginalData(editData);
  };

  if (status === "loading") return <Spinner />;

  return (
    <div className={styles.main}>
      {users.map((user: User) => (
        <UserCard
          key={user.id}
          user={user}
          isExpanded={expandedId === user.id}
          toggleExpand={() => toggleExpand(user)}
          editData={editData}
          setEditData={setEditData}
          handleCancel={handleCancel}
          handleSubmit={handleSubmit}
          isChanged={isChanged}
          isValid={isValid()}
        />
      ))}
    </div>
  );
}
