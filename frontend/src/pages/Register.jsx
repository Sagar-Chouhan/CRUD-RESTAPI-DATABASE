import { useState } from 'react'
import { registerUser } from '../api/userService';

const Register = () => {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');


    const formdata = { name, email, password };


    // const [formdata, setFormdata] = useState({
    //     name: '',
    //     email: '',
    //     password: '',
    // });
    const handleSubmit = async (e) => {
        e.preventDefault();
        // setFormdata({ ...formdata, [e.target.name]: e.target.value });
        try {
            const response = await registerUser(formdata);
            console.log('User registered successfully:', response);
            alert('User registered successfully!');
        } catch (error) {
            console.log(error.response?.data);

            alert(
                error.response?.data?.message ||
                "Error registering user"
            );
        }
    };

    return (
        <div>
            <h2>Register</h2>
            <form onSubmit={handleSubmit}>
                <label>Name:</label>
                <input value={name} onChange={(e) => setName(e.target.value)} />
                <label>Email:</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} />
                <label>Password:</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="submit">Register</button>

            </form>

        </div>
    );
}

export default Register;