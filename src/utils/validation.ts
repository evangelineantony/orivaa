export interface LoginValidationErrors {
  email?: string;
  password?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmail(rawEmail: string): string | undefined {
  const email = rawEmail.trim();
  if (!email) {
    return 'Please enter your email address.';
  }
  if (!EMAIL_PATTERN.test(email)) {
    return 'Please enter a valid email address (for example, name@domain.com).';
  }
  return undefined;
}

export function validatePassword(password: string): string | undefined {
  if (!password) {
    return 'Please enter your password.';
  }
  return undefined;
}

export function validateLoginForm(email: string, password: string): LoginValidationErrors {
  const errors: LoginValidationErrors = {};
  const emailError = validateEmail(email);
  const passwordError = validatePassword(password);

  if (emailError) {
    errors.email = emailError;
  }
  if (passwordError) {
    errors.password = passwordError;
  }

  return errors;
}
