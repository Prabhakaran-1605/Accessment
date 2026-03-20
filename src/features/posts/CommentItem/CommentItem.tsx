import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { updateComment, deleteComment } from '../postsSlice';
import type { Comment } from '../../../types';
import { formatDate } from '../../../utils/helper';
import './CommentItem.css';

interface Props {
  comment: Comment;
  postId: string;
}

const CommentItem: React.FC<Props> = ({ comment, postId }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(comment.body);

  const dispatch = useAppDispatch();
  const currentUser = useAppSelector((state) => state.auth.currentUser);

  const isOwner = currentUser?.id === comment.userId;

  const handleUpdate = () => {
    if (!editText.trim()) return;
    dispatch(updateComment({ postId, commentId: comment.id, body: editText }));
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm('Delete this comment?')) {
      dispatch(deleteComment({ postId, commentId: comment.id }));
    }
  };

  return (
    <div className="comment-item-card">
      <div className="comment-item-header">
        <div className="comment-item-user-section">
          <div className="comment-item-avatar">
            {comment.username?.charAt(0).toUpperCase()}
          </div>

          <div className="comment-item-meta">
            <div className="comment-item-topline">
              <span className="comment-item-username">{comment.username}</span>
              <span className="comment-item-date">{formatDate(comment.createdAt)}</span>
              {comment.updatedAt && (
                <span className="comment-item-edited">(edited)</span>
              )}
            </div>
          </div>
        </div>

        {isOwner && (
          <div className="comment-item-actions">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="comment-item-action edit"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="comment-item-action delete"
            >
              Delete
            </button>
          </div>
        )}
      </div>

      {isEditing ? (
        <div className="comment-item-edit-section">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="comment-item-input"
            placeholder="Edit comment"
          />

          <div className="comment-item-edit-actions">
            <button onClick={handleUpdate} className="comment-item-save-btn">
              Save
            </button>
            <button
              onClick={() => {
                setEditText(comment.body);
                setIsEditing(false);
              }}
              className="comment-item-cancel-btn"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <p className="comment-item-body">{comment.body}</p>
      )}
    </div>
  );
};

export default CommentItem;