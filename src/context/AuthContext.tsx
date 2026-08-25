import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UserPayload {
  userId: string;
  username: string;
  role: string;
}

interface AuthContextType {
  user: UserPayload | null;
  token: string | null;
  isLoggedIn: boolean;
  isAdmin: boolean;
  isAuthModalOpen: boolean;
  authModalMode: 'login' | 'register';
  openAuthModal: (mode?: 'login' | 'register') => void;
  closeAuthModal: () => void;
  login: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserPayload | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');

  useEffect(() => {
    // Read from localStorage on initial load
    const storedToken = localStorage.getItem('log_token');
    const storedUser = localStorage.getItem('log_user');

    if (storedToken) {
      setToken(storedToken);
    }

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem('log_user');
      }
    } else if (storedToken && storedToken.includes('.')) {
      try {
        let base64 = storedToken.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
        while (base64.length % 4) base64 += '=';
        const payloadStr = atob(base64);
        const payload = JSON.parse(payloadStr);
        if (payload && payload.userId) {
          const userObj: UserPayload = {
            userId: payload.userId,
            username: payload.username || 'User',
            role: payload.role || 'user',
          };
          setUser(userObj);
          localStorage.setItem('log_user', JSON.stringify(userObj));
        }
      } catch (e) {
        console.error('Failed to parse token payload', e);
      }
    }
  }, []);

  const openAuthModal = (mode: 'login' | 'register' = 'login') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const login = async (usernameInput: string, passwordInput: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: usernameInput, password: passwordInput })
      });
      const data: any = await res.json().catch(() => ({ error: '网络响应异常，无法解析' }));
      if (!res.ok) {
        return { success: false, error: data.error || '登录失败，请检查用户名和密码' };
      }

      const receivedToken = data.token;
      const receivedUser: UserPayload = data.user || {
        userId: '1',
        username: usernameInput,
        role: usernameInput.toLowerCase() === 'admin' ? 'admin' : 'user'
      };

      localStorage.setItem('log_token', receivedToken);
      localStorage.setItem('log_user', JSON.stringify(receivedUser));
      setToken(receivedToken);
      setUser(receivedUser);
      setIsAuthModalOpen(false);

      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || '网络连接失败' };
    }
  };

  const register = async (usernameInput: string, passwordInput: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: usernameInput, password: passwordInput })
      });
      const data: any = await res.json().catch(() => ({ error: '网络响应异常，无法解析' }));
      if (!res.ok) {
        return { success: false, error: data.error || '注册失败' };
      }

      if (data.token && data.user) {
        localStorage.setItem('log_token', data.token);
        localStorage.setItem('log_user', JSON.stringify(data.user));
        setToken(data.token);
        setUser(data.user);
        setIsAuthModalOpen(false);
      } else {
        // Switch to login if registered but no auto-token
        setAuthModalMode('login');
      }

      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || '网络连接失败' };
    }
  };

  const logout = () => {
    localStorage.removeItem('log_token');
    localStorage.removeItem('log_user');
    setToken(null);
    setUser(null);
  };

  // Determine if current user is admin
  const isAdmin = Boolean(
    user && (
      user.role === 'admin' ||
      user.role === 'owner' ||
      user.username.toLowerCase() === 'admin' ||
      user.username.toLowerCase() === 'eren9523' ||
      user.username.toLowerCase() === 'qiupeng'
    )
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoggedIn: !!user,
        isAdmin,
        isAuthModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
