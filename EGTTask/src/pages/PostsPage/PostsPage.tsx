import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import styles from "./PostsPage.module.css";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../app/store";
import type { User } from "../../types/User";
import type { Post } from "../../types/User";
import UserContainer from "../../components/UserContainer/UserContainer";
import UserPost from "../../components/UserPost/UserPost";
import Spinner from "../../components/Spinner/Spinner";
import {
  fetchPostsByUser,
  updatePostOnServer,
  deletePostOnServer,
} from "../../app/features/posts/postsSlice";
import { updateUserOnServer } from "../../app/features/users/usersSlice";

export default function PostsPage() {
  const { userId } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const posts = useSelector((state: RootState) => state.posts.posts);
  const postsStatus = useSelector((state: RootState) => state.posts.status);

  const [user, setUser] = useState<User | null>(null);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [editedPosts, setEditedPosts] = useState<Record<number, Post>>({});

  useEffect(() => {
    if (!userId) return;

    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setEditUser(data);
      });

    dispatch(fetchPostsByUser(userId));
  }, [userId, dispatch]);

  const handleUserSubmit = (updatedUser: User) => {
    dispatch(updateUserOnServer(updatedUser));
    setUser(updatedUser);
    setEditUser(updatedUser);
  };

  const handlePostChange = (id: number, field: keyof Post, value: string) => {
    setEditedPosts((prev) => ({
      ...prev,
      [id]: {
        ...(prev[id] || posts.find((p) => p.id === id)!),
        [field]: value,
      },
    }));
  };

  const handlePostSave = (updatedPost: Post) => {
    dispatch(updatePostOnServer(updatedPost));
    setEditedPosts((prev) => {
      const newState = { ...prev };
      delete newState[updatedPost.id];
      return newState;
    });
  };

  const handleDeletePost = (id: number) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    dispatch(deletePostOnServer(id));
    setEditedPosts((prev) => {
      const newState = { ...prev };
      delete newState[id];
      return newState;
    });
  };

  if (!user || !editUser || postsStatus === "loading") {
    return <Spinner />;
  }

  return (
    <div className={styles.main}>
      <UserContainer editUser={editUser} onSubmit={handleUserSubmit} />
      <div className={styles.posts}>
        {posts.map((post) => {
          const isEditing = post.id in editedPosts;
          const currentPost = isEditing ? editedPosts[post.id] : post;

          return (
            <UserPost
              key={post.id}
              post={currentPost}
              onChange={handlePostChange}
              onSave={handlePostSave}
              onDelete={handleDeletePost}
            />
          );
        })}
      </div>
    </div>
  );
}
