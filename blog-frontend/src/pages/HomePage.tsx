import { useState, useEffect } from 'react';
import apiClient from '../services/api';
import type { Post } from '../types'; // Import our new Post type

const HomePage = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError('');
        // Make a GET request to our public endpoint for posts
        const response = await apiClient.get('/posts');
        setPosts(response.data);
      } catch (err) {
        setError('Failed to fetch posts.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []); // The empty array ensures this effect runs only once when the component mounts

  if (loading) {
    return <p>Loading posts...</p>;
  }

  if (error) {
    return <p style={{ color: 'red' }}>{error}</p>;
  }

  return (
    <div>
      <h1>Latest Posts</h1>
      {posts.length > 0 ? (
        posts.map((post) => (
          <div key={post._id} style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
            <h2>{post.title}</h2>
            <p><em>by {post.author.username}</em></p>
            <p>{post.content.substring(0, 150)}...</p> {/* Show a preview */}
          </div>
        ))
      ) : (
        <p>No posts yet. Be the first to create one!</p>
      )}
    </div>
  );
};

export default HomePage;