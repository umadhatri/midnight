'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { AuthUser, UserRole, PRESET_ACCOUNTS } from '@/types/auth';
import { connect1AMWallet } from '@/services/1amWallet';
import { createConnectedSession, ConnectedSession } from '@/lib/midnight';

interface AuthContextType {
  user: AuthUser | null;
  role: UserRole;
  isAuthenticated: boolean;
  walletAddress: string | null;
  session: ConnectedSession | null;
  isConnectingWallet: boolean;
  walletError: string | null;
  connectExtensionWallet: () => Promise<void>;
  loginAsPreset: (preset: 'fintech' | 'regulator') => void;
  switchRole: (role: UserRole) => void;
  logout: () => void;
  isLoginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(PRESET_ACCOUNTS.fintech);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [session, setSession] = useState<ConnectedSession | null>(null);
  const [isConnectingWallet, setIsConnectingWallet] = useState(false);
  const [walletError, setWalletError] = useState<string | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  useEffect(() => {
    const savedRole = localStorage.getItem('pvc_user_role') as UserRole | null;
    if (savedRole === 'regulator_auditor') {
      setUser(PRESET_ACCOUNTS.regulator);
    } else if (savedRole === 'fintech_officer') {
      setUser(PRESET_ACCOUNTS.fintech);
    }
  }, []);

  const connectExtensionWallet = async () => {
    setIsConnectingWallet(true);
    setWalletError(null);
    try {
      const conn = await connect1AMWallet('preprod');
      const midnightSession = await createConnectedSession(conn.connectedAPI);
      
      setSession(midnightSession);
      setWalletAddress(conn.unshieldedAddress);

      // Create connected 1AM user session
      const connectedUser: AuthUser = {
        id: 'usr_1am_extension',
        name: 'Connected 1AM Wallet',
        email: `${conn.unshieldedAddress.slice(0, 14)}...`,
        role: 'fintech_officer',
        organization: '1AM Preprod Network',
        badgeText: '1AM Wallet',
        avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150',
      };

      setUser(connectedUser);
      localStorage.setItem('pvc_user_role', 'fintech_officer');
      setIsLoginModalOpen(false);
    } catch (err) {
      setWalletError(err instanceof Error ? err.message : 'Failed to connect 1AM Midnight wallet extension');
    } finally {
      setIsConnectingWallet(false);
    }
  };

  const loginAsPreset = (preset: 'fintech' | 'regulator') => {
    const account = PRESET_ACCOUNTS[preset];
    setUser(account);
    setSession(null);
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
    setWalletAddress(null);
    setSession(null);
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
        walletAddress,
        session,
        isConnectingWallet,
        walletError,
        connectExtensionWallet,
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
