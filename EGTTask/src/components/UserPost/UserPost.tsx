import styles from "./UserPost.module.css";
import InputField from "../InputField/InputField";
import EditButton from "../EditButton/EditButton";
import Button from "../Button/Button";
import type { Post } from "../../types/User";
import TextAreaField from "../TextAreaField/TextAreaField";
import { useState, useEffect } from "react";

interface Props {
  post: Post;
  onChange: (id: number, field: keyof Post, value: string) => void;
  onSave: (updatedPost: Post) => void;
  onDelete: (id: number) => void;
}

export default function UserPost({
  post,
  onChange,
  onSave,
  onDelete,
}: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [originalPost, setOriginalPost] = useState<Post>(post);

  useEffect(() => {
    if (isEditing) {
      setOriginalPost(post);
    }
  }, [isEditing]);

  const handleChange = (field: keyof Post, value: string) => {
    onChange(post.id, field, value);
  };

  const handleCancel = () => {
    if (post.title !== originalPost.title) {
      onChange(post.id, "title", originalPost.title);
    }
    if (post.body !== originalPost.body) {
      onChange(post.id, "body", originalPost.body);
    }
  };

  const handleSubmit = () => {
    onSave(post);
    setIsEditing(false);
  };

  const isPostChanged = post.title !== originalPost.title || post.body !== originalPost.body;

  return (
    <div className={styles.main}>
      <div className={styles.editBtnDiv}>
        <EditButton
          isEditing={isEditing}
          variant="square"
          onClick={() => setIsEditing((prev) => !prev)}
        />
      </div>

      {isEditing ? (
        <>
          <InputField
            label="Title"
            value={post.title}
            onChange={(value) => handleChange("title", value)}
            required
            fieldKey="title"
            showError={false}
          />
          <TextAreaField
            label="Body"
            value={post.body}
            onChange={(value) => handleChange("body", value)}
            required
            fieldKey="body"
            showError={false}
          />
          <div className={styles.actions}>
            <Button variant="cancel" onClick={() => onDelete(post.id)}>
              Delete
            </Button>
            <Button variant="cancel" onClick={handleCancel} disabled={!isPostChanged}>
              Cancel
            </Button>
            <Button variant="submit" onClick={handleSubmit} disabled={!isPostChanged}>
              Submit
            </Button>
          </div>
        </>
      ) : (
        <>
          <h3 className={styles.title}>{post.title}</h3>
          <p>{post.body}</p>
        </>
      )}
    </div>
  );
}
