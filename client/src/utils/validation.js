export const validateEmail = (email) => {
  const regex = /^\S+@\S+\.\S+$/;
  return regex.test(email);
};

export const validatePassword = (password) => {
  if (!password || password.length < 6) {
    return 'Password must be at least 6 characters';
  }
  return null;
};

export const validateRequired = (value, fieldName) => {
  if (!value || (typeof value === 'string' && !value.trim())) {
    return `${fieldName} is required`;
  }
  return null;
};

export const validateTaskForm = (form) => {
  const errors = {};

  const titleError = validateRequired(form.title, 'Title');
  if (titleError) errors.title = titleError;

  if (!form.dueDate) {
    errors.dueDate = 'Due date is required';
  }

  if (!form.assignedUser) {
    errors.assignedUser = 'Assigned user is required';
  }

  return errors;
};

export const validateAuthForm = (form, isLogin = false) => {
  const errors = {};

  if (!isLogin) {
    const nameError = validateRequired(form.name, 'Name');
    if (nameError) errors.name = nameError;
  }

  if (!form.email) {
    errors.email = 'Email is required';
  } else if (!validateEmail(form.email)) {
    errors.email = 'Please enter a valid email';
  }

  const passwordError = validatePassword(form.password);
  if (passwordError) errors.password = passwordError;

  return errors;
};
