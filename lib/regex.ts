// Email: simple email regex
export const emailRegex = /^\S+@\S+\.\S+$/;

// Password: min 6 chars, at least 1 uppercase, 1 lowercase, 1 number
export const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{6,}$/;

// Phone: 10 digits only (optional)
export const phoneRegex = /^\d{10}$/;
