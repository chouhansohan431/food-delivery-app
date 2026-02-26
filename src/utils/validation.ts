export const validateEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const validatePassword = (password: string) => password.length >= 6;

export const validateName = (name: string) => name.trim().length >= 2;

export const validatePhone = (phone: string) => /^\d{10}$/.test(phone);
