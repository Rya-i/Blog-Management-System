import { useState, useEffect } from 'react';

function PostForm({ onSubmit, editingPost, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: '',
    status: 'draft'
  });

  useEffect(() => {
    if (editingPost) {
      setFormData({
        title: editingPost.title,
        content: editingPost.content,
        author: editingPost.author,
        status: editingPost.status
      });
    }
  }, [editingPost]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.content || !formData.author) {
      alert('Please fill in all fields');
      return;
    }

    if (editingPost) {
      onSubmit(editingPost._id, formData);
    } else {
      onSubmit(formData);
    }

    setFormData({
      title: '',
      content: '',
      author: '',
      status: 'draft'
    });
  };

  const handleCancelClick = () => {
    setFormData({
      title: '',
      content: '',
      author: '',
      status: 'draft'
    });
    onCancel();
  };

  return (
    <div className="form-section">
      <h2>{editingPost ? '✏️ Edit Post' : '➕ Create New Post'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter post title"
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="Write your post content here..."
          />
        </div>

        <div className="form-group">
          <label htmlFor="author">Author</label>
          <input
            type="text"
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            placeholder="Enter author name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button type="submit" className="btn btn-primary">
            {editingPost ? 'Update Post' : 'Create Post'}
          </button>
          {editingPost && (
            <button type="button" className="btn btn-danger" onClick={handleCancelClick}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default PostForm;