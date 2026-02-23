import PostItem from './PostItem';

function PostList({ posts, loading, onEdit, onDelete, currentUserId }) {
  if (loading) {
    return <div className="loading">Loading posts...</div>;
  }

  if (posts.length === 0) {
    return (
      <div className="no-posts">
        <p>No posts yet. Create your first post above!</p>
      </div>
    );
  }

  return (
    <div className="posts-section">
      <h2> All Posts ({posts.length})</h2>
      <div className="posts-grid">
        {posts.map(post => (
          <PostItem
            key={post._id}
            post={post}
            onEdit={onEdit}
            onDelete={onDelete}
            currentUserId={currentUserId}
          />
        ))}
      </div>
    </div>
  );
}

export default PostList;