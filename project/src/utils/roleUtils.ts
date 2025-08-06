
// Utility functions for role management
export type UserRole = 'user' | 'doctor' | 'hr';

export const getUserRole = (email: string): UserRole => {
  if (email.includes('doctor@')) return 'doctor';
  if (email.includes('hr@')) return 'hr';
  return 'user';
};

export const getRoleRedirectPath = (role: UserRole): string => {
  switch (role) {
    case 'doctor':
      return '/dashboard/doctor';
    case 'hr':
      return '/dashboard/hr';
    case 'user':
    default:
      return '/';
  }
};

export const isValidRole = (role: string): role is UserRole => {
  return ['user', 'doctor', 'hr'].includes(role);
};
