function PostItem({ post, onEdit, onDelete, currentUserId }) {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Check if current user is the owner of this post
  const isOwner = post.user === currentUserId;

  return (
    <div className="post-card">
      <div className="post-header">
        <h3 className="post-title">{post.title}</h3>
        <span className={`post-status status-${post.status}`}>
          {post.status === 'published' ? '✓ Published' : '📝 Draft'}
        </span>
      </div>

      <p className="post-author">By {post.author}</p>
      
      <p className="post-content">
        {post.content.length > 150 
          ? `${post.content.substring(0, 150)}...` 
          : post.content}
      </p>

      <p className="post-date">
        Created: {formatDate(post.createdAt)}
      </p>

      {isOwner && (
        <div className="post-actions">
          <button 
            className="btn btn-edit"
            onClick={() => onEdit(post)}
          >
            ✏️ Edit
          </button>
          <button 
            className="btn btn-danger"
            onClick={() => onDelete(post._id)}
          >
            🗑️ Delete
          </button>
        </div>
      )}

      {!isOwner && (
        <div className="post-info">
          <p style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.85rem', fontStyle: 'italic' }}>
            Posted by another user
          </p>
        </div>
      )}
    </div>
  );
}

export default PostItem;