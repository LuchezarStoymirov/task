import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./TasksPage.module.css";
import {
  fetchTasks,
  selectAllTasks,
  updateTaskStatus,
} from "../../app/features/tasks/tasksSlice";
import {
  fetchUsers,
  selectUsers,
} from "../../app/features/users/usersSlice";
import type { AppDispatch, RootState } from "../../app/store";
import type { Task } from "../../types/Task";
import Table from "../../components/Table/Table";
import InputField from "../../components/InputField/InputField";
import SelectField from "../../components/SelectField/SelectField";
import Spinner from "../../components/Spinner/Spinner";

const PAGE_SIZE = 10;

export default function TasksPage() {
  const dispatch = useDispatch<AppDispatch>();
  const allTasks = useSelector(selectAllTasks);
  const allUsers = useSelector(selectUsers);
  const tasksStatus = useSelector((state: RootState) => state.tasks.status);
  const usersStatus = useSelector((state: RootState) => state.users.status);

  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<
    "all" | "completed" | "not_completed"
  >("all");
  const [titleFilter, setTitleFilter] = useState("");
  const [userFilter, setUserFilter] = useState("");

  useEffect(() => {
    dispatch(fetchTasks());
    dispatch(fetchUsers());
  }, [dispatch]);

  if (tasksStatus === "loading" || usersStatus === "loading") {
    return <Spinner />;
  }

  const filteredTasks = allTasks.filter((task) => {
    const matchStatus =
      statusFilter === "all" ||
      (statusFilter === "completed" && task.completed) ||
      (statusFilter === "not_completed" && !task.completed);

    const matchTitle = task.title
      .toLowerCase()
      .includes(titleFilter.toLowerCase());

    const user = allUsers.find((u) => u.id === task.userId);
    const matchUser =
      userFilter === "" ||
      (user && user.name.toLowerCase().includes(userFilter.toLowerCase()));

    return matchStatus && matchTitle && matchUser;
  });

  const handleStatusToggle = (task: Task) => {
    dispatch(updateTaskStatus({ id: task.id, completed: !task.completed }));
  };

  return (
    <div className={styles.main}>
      <div className={styles.filters}>
        <SelectField
          label="Status"
          value={statusFilter}
          onChange={(value) =>
            setStatusFilter(value as "all" | "completed" | "not_completed")
          }
          options={[
            { label: "All", value: "all" },
            { label: "Completed", value: "completed" },
            { label: "Not Completed", value: "not_completed" },
          ]}
          fieldKey="statusFilter"
          showError={false}
        />

        <InputField
          label="Title"
          value={titleFilter}
          onChange={setTitleFilter}
          fieldKey="titleFilter"
          showError={false}
        />

        <InputField
          label="User Name"
          value={userFilter}
          onChange={setUserFilter}
          fieldKey="userFilter"
          showError={false}
        />
      </div>

      <Table
        tasks={filteredTasks}
        users={allUsers}
        currentPage={currentPage}
        pageSize={PAGE_SIZE}
        onPageChange={setCurrentPage}
        onToggleStatus={handleStatusToggle}
      />
    </div>
  );
}
