import React, { useState } from 'react';

const SignupForm = () => {
  // ✅ Requirement: State for each input and a submitted flag
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [submitted, setSubmitted] = useState(false);

  // Generic handler to update state based on input "name"
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Reset submission view if user starts typing again
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    // ✅ Requirement: Prevent page reload
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <h3>Signup Form</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div>
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>
        <div>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
        </div>
        <button type="submit">Submit</button>
      </form>

      {/* ✅ Requirement: Display inputs in real-time as you type */}
      <div style={{ marginTop: '20px', fontSize: '0.9rem', color: '#666' }}>
        <h4>Live Preview:</h4>
        <p>Email: {formData.email}</p>
        <p>Password: {formData.password}</p>
        <p>Confirm: {formData.confirmPassword}</p>
      </div>

      <hr />

      {/* ✅ Requirement: Success message appears after submit */}
      {submitted && (
        <div style={{ color: 'green', fontWeight: 'bold' }}>
          <p>Form submitted!</p>
          <p>Email: {formData.email}</p>
          <p>Password: {formData.password}</p>
        </div>
      )}
    </div>
  );
};

export default SignupForm;