// Mock authentication service for testing when Firebase is not available
// This allows testing the dashboard UI without Firebase setup

interface MockUser {
  uid: string;
  email: string;
}

const MOCK_USERS: Record<string, string> = {
  'demo@test.com': 'demo123',
  'test@test.com': 'test123',
  'user@example.com': 'password123',
};

let currentUser: MockUser | null = null;
let authListeners: Array<(user: MockUser | null) => void> = [];

export const mockAuthService = {
  // Sign up
  signup: async (email: string, password: string): Promise<void> => {
    console.log('📝 Mock signup:', email);
    if (MOCK_USERS[email]) {
      throw new Error('auth/email-already-in-use');
    }
    if (password.length < 6) {
      throw new Error('auth/weak-password');
    }
    MOCK_USERS[email] = password;
    currentUser = { uid: Math.random().toString(), email };
    notifyListeners();
  },

  // Sign in
  signin: async (email: string, password: string): Promise<void> => {
    console.log('🔐 Mock signin:', email);
    if (!MOCK_USERS[email]) {
      throw new Error('auth/user-not-found');
    }
    if (MOCK_USERS[email] !== password) {
      throw new Error('auth/wrong-password');
    }
    currentUser = { uid: Math.random().toString(), email };
    notifyListeners();
  },

  // Sign out
  signout: async (): Promise<void> => {
    console.log('🚪 Mock signout');
    currentUser = null;
    notifyListeners();
  },

  // Get current user
  getCurrentUser: (): MockUser | null => {
    return currentUser;
  },

  // Listen to auth changes
  onAuthChange: (callback: (user: MockUser | null) => void): (() => void) => {
    authListeners.push(callback);
    callback(currentUser);
    return () => {
      authListeners = authListeners.filter((listener) => listener !== callback);
    };
  },

  // Get available demo accounts
  getDemoAccounts: (): Array<{ email: string; password: string }> => {
    return [
      { email: 'demo@test.com', password: 'demo123' },
      { email: 'test@test.com', password: 'test123' },
      { email: 'user@example.com', password: 'password123' },
    ];
  },
};

function notifyListeners() {
  authListeners.forEach((listener) => listener(currentUser));
}
