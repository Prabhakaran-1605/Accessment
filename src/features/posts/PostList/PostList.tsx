import React, { useEffect, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { fetchPostsFromAPI } from '../postsSlice';
import PostItem from '../PostItem/PostItem';
import CreatePost from '../CreatePost/CreatePost';
import SearchFilter from '../../../components/SearchFilter/SearchFilter';
import './PostList.css';

const PostList: React.FC = () => {
  const dispatch = useAppDispatch();
  const { posts, loading, filter, searchTerm } = useAppSelector((state) => state.posts);

  useEffect(() => {
    if (posts.length === 0) {
      dispatch(fetchPostsFromAPI());
    }
  }, [dispatch, posts.length]);

  const filteredPosts = useMemo(() => {
    let filtered = [...posts];

    if (searchTerm) {
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.body.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.username.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filter === 'newest') {
      filtered.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    } else if (filter === 'popular') {
      filtered.sort((a, b) => b.likes - a.likes);
    }

    return filtered;
  }, [posts, filter, searchTerm]);

  if (loading) {
    return (
      <div className="post-list-page">
        <div className="post-list-container">
          <div className="post-list-status-card">
            <div className="post-loader"></div>
            <p>Loading posts...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="post-list-page">
      <div className="post-list-container">
        <CreatePost />
        <SearchFilter />

        {filteredPosts.length === 0 ? (
          <div className="post-list-empty-state">
            <h3>No posts found</h3>
            <p>Try changing the search or filter, or be the first to create a post.</p>
          </div>
        ) : (
          <div className="post-items-wrapper">
            {filteredPosts.map((post) => (
              <PostItem key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PostList;