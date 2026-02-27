import React, { useState } from 'react';

const SignupFormWithValidation = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });

  // ✅ Requirement: Track which fields have been "touched"
  const [touched, setTouched] = useState({
    email: false,
    password: false,
    confirmPassword: false
  });

  // Validation Logic
  const errors = {
    email: !formData.email.includes('@') ? 'Email must contain "@"' : '',
    password: formData.password.length < 6 ? 'Password must be at least 6 chars' : '',
    confirmPassword: formData.confirmPassword !== formData.password ? 'Passwords do not match' : '',
    required: !formData.email || !formData.password || !formData.confirmPassword
  };

  // ✅ Requirement: Disable submit button if invalid
  const isFormValid = !errors.email && !errors.password && !errors.confirmPassword && !errors.required;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // ✅ Requirement: Validate on blur (sets field as touched)
  const handleBlur = (e) => {
    setTouched({ ...touched, [e.target.name]: true });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      alert('Account Created Successfully!');
    }
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ddd' }}>
      <h3>Signup with Validation</h3>
      <form onSubmit={handleSubmit}>
        
        {/* Email Field */}
        <div>
          <label>Email: </label>
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.email && errors.email && <span style={{ color: 'red' }}> ❌ {errors.email}</span>}
        </div>

        {/* Password Field */}
        <div style={{ marginTop: '10px' }}>
          <label>Password: </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.password && errors.password && <span style={{ color: 'red' }}> ❌ {errors.password}</span>}
        </div>

        {/* Confirm Password Field */}
        <div style={{ marginTop: '10px' }}>
          <label>Confirm: </label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.confirmPassword && errors.confirmPassword && <span style={{ color: 'red' }}> ❌ {errors.confirmPassword}</span>}
        </div>

        <button 
          type="submit" 
          disabled={!isFormValid}
          style={{ marginTop: '15px', cursor: isFormValid ? 'pointer' : 'not-allowed' }}
        >
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default SignupFormWithValidation;