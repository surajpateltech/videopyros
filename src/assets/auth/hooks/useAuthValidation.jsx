import { useState } from 'react';

export const useAuthValidation = () => {
  const [errors, setErrors] = useState({});

  const validateLogin = (email, password) => {
    const newErrors = {};

    if (!email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) 
      newErrors.email = 'Email is invalid';

    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 6) 
      newErrors.password = 'Password must be at least 6 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateRegistration = (username, email, password, confirmPassword) => {
    const newErrors = {};

    if (!username) newErrors.username = 'Username is required';
    else if (username.length < 3) 
      newErrors.username = 'Username must be at least 3 characters';

    if (!email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) 
      newErrors.email = 'Email is invalid';

    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 6) 
      newErrors.password = 'Password must be at least 6 characters';

    if (password !== confirmPassword) 
      newErrors.confirmPassword = 'Passwords do not match';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return { errors, validateLogin, validateRegistration };
};