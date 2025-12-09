import { User, ApiResponse } from '../types';

const USER_STORAGE_KEY = 'privapen_users';
const SESSION_KEY = 'privapen_session';

const getUsers = (): User[] => {
  try {
    return JSON.parse(localStorage.getItem(USER_STORAGE_KEY) || '[]');
  } catch { return []; }
};

const saveUsers = (users: User[]) => {
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(users));
};

export const AuthService = {
  register: async (email: string, password: string): Promise<ApiResponse<User>> => {
    // Simulate delay
    await new Promise(r => setTimeout(r, 500));
    
    const users = getUsers();
    if (users.find(u => u.email === email)) {
      return { success: false, error: 'User already exists' };
    }

    const newUser: User = {
      id: Math.random().toString(36).substring(2, 10),
      email,
      name: email.split('@')[0],
    };

    users.push(newUser);
    saveUsers(users);
    
    // Auto login
    localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
    return { success: true, data: newUser };
  },

  login: async (email: string, password: string): Promise<ApiResponse<User>> => {
    await new Promise(r => setTimeout(r, 500));
    
    const users = getUsers();
    const user = users.find(u => u.email === email);
    
    // In a real app, verify password hash. Here we just mock it.
    if (user && password.length > 0) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      return { success: true, data: user };
    }

    return { success: false, error: 'Invalid credentials' };
  },

  logout: () => {
    localStorage.removeItem(SESSION_KEY);
  },

  getCurrentUser: (): User | null => {
    try {
      const stored = localStorage.getItem(SESSION_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  }
};
