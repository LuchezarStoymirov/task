import styles from "./Table.module.css";
import type { Task } from "../../types/Task";
import type { User } from "../../types/User";

interface Props {
  tasks: Task[];
  users: User[];
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onToggleStatus: (task: Task) => void;
}

export default function Table({
  tasks,
  users,
  currentPage,
  pageSize,
  onPageChange,
  onToggleStatus,
}: Props) {
  const totalPages = Math.ceil(tasks.length / pageSize);
  const paginatedTasks = tasks.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const getUserName = (userId: number) => {
    const user = users.find((u) => u.id === userId);
    return user ? user.name : `User ${userId}`;
  };

  return (
    <div className={styles.main}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>User</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {paginatedTasks.map((task) => (
            <tr key={task.id}>
              <td>{task.id}</td>
              <td>{task.title}</td>
              <td>{getUserName(task.userId)}</td>
              <td
                className={styles.statusCell}
                onClick={() => onToggleStatus(task)}
              >
                <img
                  src={
                    task.completed
                      ? "/check-solid-full.svg"
                      : "/x-solid-full.svg"
                  }
                  alt={task.completed ? "Completed" : "Not Completed"}
                  className={`${styles.statusIcon} ${
                    task.completed ? styles.completed : styles.notCompleted
                  }`}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={styles.pagination}>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            disabled={currentPage === i + 1}
            onClick={() => onPageChange(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
