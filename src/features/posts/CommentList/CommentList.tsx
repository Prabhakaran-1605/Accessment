import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { addComment } from '../postsSlice';
import type { Comment } from '../../../types';
import CommentItem from '../CommentItem/CommentItem';
import './CommentList.css';

interface Props {
  postId: string;
  comments: Comment[];
}

const CommentList: React.FC<Props> = ({ postId, comments }) => {
  const [newComment, setNewComment] = useState('');

  const dispatch = useAppDispatch();
  const currentUser = useAppSelector((state) => state.auth.currentUser);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser || !newComment.trim()) return;

    dispatch(
      addComment({
        postId,
        userId: currentUser.id,
        username: currentUser.username,
        body: newComment,
      })
    );

    setNewComment('');
  };

  return (
    <div className="comment-list-wrapper">
      <form onSubmit={handleSubmit} className="comment-form">
        <div className="comment-input-row">
          <input
            type="text"
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="comment-input"
          />

          <button type="submit" className="comment-submit-btn">
            Comment
          </button>
        </div>
      </form>

      <div className="comment-items">
        {comments.length > 0 ? (
          comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} postId={postId} />
          ))
        ) : (
          <div className="comment-empty-state">
            No comments yet. Start the conversation.
          </div>
        )}
      </div>
    </div>
  );
};

export default CommentList;