'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { AuthUser, UserRole, PRESET_ACCOUNTS } from '@/types/auth';

interface AuthContextType {
  user: AuthUser | null;
  role: UserRole;
  isAuthenticated: boolean;
  loginAsPreset: (preset: 'fintech' | 'regulator') => void;
  switchRole: (role: UserRole) => void;
  logout: () => void;
  isLoginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Default to Fintech Officer preset on start for rapid testing
  const [user, setUser] = useState<AuthUser | null>(PRESET_ACCOUNTS.fintech);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  useEffect(() => {
    const savedRole = localStorage.getItem('pvc_user_role') as UserRole | null;
    if (savedRole === 'regulator_auditor') {
      setUser(PRESET_ACCOUNTS.regulator);
    } else if (savedRole === 'fintech_officer') {
      setUser(PRESET_ACCOUNTS.fintech);
    }
  }, []);

  const loginAsPreset = (preset: 'fintech' | 'regulator') => {
    const account = PRESET_ACCOUNTS[preset];
    setUser(account);
    localStorage.setItem('pvc_user_role', account.role);
    setIsLoginModalOpen(false);
  };

  const switchRole = (newRole: UserRole) => {
    if (newRole === 'regulator_auditor') {
      loginAsPreset('regulator');
    } else if (newRole === 'fintech_officer') {
      loginAsPreset('fintech');
    } else {
      logout();
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('pvc_user_role');
  };

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  const role: UserRole = user ? user.role : 'guest';
  const isAuthenticated = user !== null;

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isAuthenticated,
        loginAsPreset,
        switchRole,
        logout,
        isLoginModalOpen,
        openLoginModal,
        closeLoginModal,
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
