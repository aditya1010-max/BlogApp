import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../services/api'; // Our pre-configured axios instance
import axios, { AxiosError } from "axios";

const RegisterPage = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(''); // State to hold error messages
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent page reload
    setError(''); // Clear previous errors

    try {
      // Send a POST request to the register endpoint
      await apiClient.post('/auth/register', {
        username,
        email,
        password,
      });
      
      // If registration is successful, navigate to the login page
      navigate('/login');

    }catch (err: unknown) {
  // Safely check if it's an Axios error
  if (axios.isAxiosError(err)) {
    const axiosError = err as AxiosError<{ message: string }>;

    if (axiosError.response?.data?.message) {
      setError(axiosError.response.data.message);
    } else {
      setError("Registration failed. Please try again.");
    }
  } else if (err instanceof Error) {
    // Generic JS error
    setError(err.message);
  } else {
    setError("An unknown error occurred.");
  }
}
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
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
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default RegisterPage;