import React, { useState } from "react";

export default function MultipleInputForm() {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const [error, setError] = useState('');

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        // ✅ validation inside submit
        if (formData.name === '') {
            setError('Name is required');
        } else if (formData.email === '') {
            setError('Email is required');
        } else if (formData.password === '') {
            setError('Password is required');
        } else {
            setError('');
            console.log('Form submitted successfully', formData);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                /><br />

                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                /><br />

                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                /><br /><br />

                <button type="submit">Submit</button>

                {/* ✅ show error */}
                {error && <p style={{ color: 'red' }}>{error}</p>}

                <p>Your Name is {formData.name}</p>
                <p>Your Email is {formData.email}</p>
                <p>Your Password is {formData.password}</p>
            </div>
        </form>
    );
}