import { useState } from 'react'
import { loginUser } from '../api/userService';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        const formData = { email, password };
        try {
            const response = await loginUser(formData);
            console.log('Login successful:', response);
            // Store the token in localStorage
            if (response && response.data && response.data.token) {
                localStorage.setItem('token', response.data.token);
                navigate('/dashboard'); // Redirect to dashboard after successful login
            }

        } catch (error) {
            console.error('Login failed:', error);
        }
    };

    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <input value={email} onChange={(e) => setEmail(e.target.value)} />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="submit">Login</button>

            </form>
        </div>
    )
};

export default Login;
