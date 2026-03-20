import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { deletePost, likePost, sharePost, updatePost } from '../postsSlice';
import type { Post } from '../../../types';
import { formatDate } from '../../../utils/helper';
import CommentList from '../CommentList/CommentList';
import './PostItem.css';

interface Props {
  post: Post;
}

const PostItem: React.FC<Props> = ({ post }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ title: post.title, body: post.body });
  const [showComments, setShowComments] = useState(false);

  const dispatch = useAppDispatch();
  const currentUser = useAppSelector((state) => state.auth.currentUser);

  const isOwner = currentUser?.id === post.userId;

  const handleUpdate = () => {
    dispatch(updatePost({ id: post.id, ...editData }));
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm('Delete this post?')) {
      dispatch(deletePost(post.id));
    }
  };

  const handleShare = () => {
    if (!currentUser) return;
    dispatch(
      sharePost({
        postId: post.id,
        userId: currentUser.id,
        username: currentUser.username,
      })
    );
  };

  return (
    <div className="post-card">
      <div className="post-card-header">
        <div className="post-user-info">
          <div className="post-avatar">
            {post.username?.charAt(0).toUpperCase()}
          </div>

          <div className="post-user-meta">
            <h3>{post.username}</h3>
            <p>{formatDate(post.createdAt)}</p>
            {post.updatedAt && <span className="post-edited">(edited)</span>}
          </div>
        </div>

        {isOwner && (
          <div className="post-owner-actions">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="post-owner-btn edit"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="post-owner-btn delete"
            >
              Delete
            </button>
          </div>
        )}
      </div>

      {isEditing ? (
        <div className="post-edit-section">
          <input
            type="text"
            value={editData.title}
            onChange={(e) => setEditData({ ...editData, title: e.target.value })}
            className="post-edit-input"
            placeholder="Edit title"
          />

          <textarea
            value={editData.body}
            onChange={(e) => setEditData({ ...editData, body: e.target.value })}
            className="post-edit-textarea"
            rows={4}
            placeholder="Edit your post"
          />

          <div className="post-edit-actions">
            <button onClick={handleUpdate} className="post-btn-primary">
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="post-btn-secondary"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="post-content">
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </div>
      )}

      <div className="post-actions-bar">
        <button
          onClick={() => dispatch(likePost(post.id))}
          className="post-action-btn"
        >
          <span>👍</span>
          <span>{post.likes}</span>
        </button>

        <button
          onClick={() => setShowComments(!showComments)}
          className="post-action-btn"
        >
          <span>💬</span>
          <span>{post.comments.length}</span>
        </button>

        <button onClick={handleShare} className="post-action-btn">
          <span>🔄</span>
          <span>{post.shares}</span>
        </button>
      </div>

      {showComments && (
        <div className="post-comments-section">
          <CommentList postId={post.id} comments={post.comments} />
        </div>
      )}
    </div>
  );
};

export default PostItem;