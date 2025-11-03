import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import styles from "./NavBar.module.css";
import Button from "../Button/Button";
import { fetchUsers, selectUsers } from "../../app/features/users/usersSlice";
import type { AppDispatch } from "../../app/store";

export default function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const users = useSelector(selectUsers);

  const breadcrumbs = location.pathname
    .split("/")
    .filter(Boolean)
    .filter((crumb) => crumb !== "posts")
    .map((crumb, idx, arr) => {
      const path = "/" + arr.slice(0, idx + 1).join("/");
      const userId = Number(crumb);
      const user = users.find((u) => u.id === userId);
      const label = isNaN(userId) ? crumb : user?.name || `User ${userId}`;
      return { label, path };
    });

  useEffect(() => {
    if (users.length === 0) {
      dispatch(fetchUsers());
    }
  }, [dispatch, users.length]);

  const isOnTasksPage = location.pathname === "/tasks";

  return (
    <div className={styles.main}>
      <div className={styles.actions}>
        <div className={styles.breadcrumbs}>
          <Link to="/">Home</Link>
          {breadcrumbs.map((crumb) => (
            <span key={crumb.path}>
              <span className={styles.separator}> / </span>
              <span className={styles.label}>{crumb.label}</span>
            </span>
          ))}
        </div>

        {!isOnTasksPage && (
          <Button variant="submit" onClick={() => navigate("/tasks")}>
            Tasks
          </Button>
        )}
      </div>
    </div>
  );
}
