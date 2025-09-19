import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/userAuth'; // Import our custom auth hook
import apiClient from '../services/api';
import { AxiosError } from "axios";


const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth(); // Get the login function from our context
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      // Send a POST request to the login endpoint
      const response = await apiClient.post('/auth/login', {
        email,
        password,
      });

      // The backend sends back a token and user info
      const { token, ...userData } = response.data;
      
      // Call the login function from AuthContext to update the global state
      login(userData, token);
      
      // Redirect the user to the homepage
      navigate('/');

    } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    console.error(error);

    if (error.response?.data?.message) {
        setError(error.response.data.message);
    } else {
        setError("Login failed. Please check your credentials.");
    }
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default LoginPage;