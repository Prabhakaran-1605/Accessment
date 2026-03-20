import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { createPost } from '../postsSlice';
import './CreatePost.css';

const CreatePost: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', body: '' });

  const dispatch = useAppDispatch();
  const currentUser = useAppSelector((state) => state.auth.currentUser);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser) return;

    dispatch(
      createPost({
        userId: currentUser.id,
        username: currentUser.username,
        title: formData.title,
        body: formData.body,
      })
    );

    setFormData({ title: '', body: '' });
    setShowForm(false);
  };

  return (
    <div className="create-post-card">
      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          className="create-post-trigger"
        >
          <span className="create-post-avatar">
            {currentUser?.name?.charAt(0).toUpperCase() || 'U'}
          </span>
          <span className="create-post-placeholder">
            What&apos;s on your mind, {currentUser?.name || 'User'}?
          </span>
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="create-post-form">
          <div className="create-post-form-header">
            <div className="create-post-user">
              <div className="create-post-avatar large">
                {currentUser?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div>
                <h3>Create Post</h3>
                <p>Share your thoughts with everyone</p>
              </div>
            </div>
          </div>

          <input
            type="text"
            placeholder="Enter post title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="create-post-input"
            required
          />

          <textarea
            placeholder="What's on your mind?"
            value={formData.body}
            onChange={(e) => setFormData({ ...formData, body: e.target.value })}
            className="create-post-textarea"
            rows={5}
            required
          />

          <div className="create-post-actions">
            <button type="submit" className="create-post-submit">
              Post
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="create-post-cancel"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default CreatePost;