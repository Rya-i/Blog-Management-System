import { useState, useEffect } from 'react';
import PostForm from './components/PostForm';
import PostList from './components/PostList';
import Login from './components/Login';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/posts';

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingPost, setEditingPost] = useState(null);
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Configure axios to send token with every request
  const getAuthConfig = () => {
    const token = localStorage.getItem('token');
    return {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
  };

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
      fetchPosts();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get(API_URL, getAuthConfig());
      setPosts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching posts:', error);
      if (error.response?.status === 401) {
        handleLogout();
      }
      setLoading(false);
    }
  };

  const handleCreatePost = async (postData) => {
    try {
      const response = await axios.post(API_URL, postData, getAuthConfig());
      setPosts([response.data, ...posts]);
    } catch (error) {
      console.error('Error creating post:', error);
      alert(error.response?.data?.message || 'Failed to create post');
    }
  };

  const handleUpdatePost = async (id, postData) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, postData, getAuthConfig());
      setPosts(posts.map(post => post._id === id ? response.data : post));
      setEditingPost(null);
    } catch (error) {
      console.error('Error updating post:', error);
      alert(error.response?.data?.message || 'Failed to update post');
    }
  };

  const handleDeletePost = async (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await axios.delete(`${API_URL}/${id}`, getAuthConfig());
        setPosts(posts.filter(post => post._id !== id));
      } catch (error) {
        console.error('Error deleting post:', error);
        alert(error.response?.data?.message || 'Failed to delete post');
      }
    }
  };

  const handleEditClick = (post) => {
    setEditingPost(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingPost(null);
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    fetchPosts();
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setIsAuthenticated(false);
    setPosts([]);
  };

  if (!isAuthenticated) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="container">
      <div className="dashboard">
        <div className="dashboard-nav">
          <div className="user-info">
            <div className="user-avatar">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="user-details">
              <h3>{user?.name}</h3>
              <p>{user?.email}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="btn btn-logout">
            🚪 Logout
          </button>
        </div>

        <div className="dashboard-header">
          <h1>📝 Blog Dashboard</h1>
          <p>Manage your blog posts with MongoDB Atlas</p>
        </div>

        <PostForm
          onSubmit={editingPost ? handleUpdatePost : handleCreatePost}
          editingPost={editingPost}
          onCancel={handleCancelEdit}
        />

        <PostList
          posts={posts}
          loading={loading}
          onEdit={handleEditClick}
          onDelete={handleDeletePost}
          currentUserId={user?._id}
        />
      </div>
    </div>
  );
}

export default App;