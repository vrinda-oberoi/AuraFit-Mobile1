import React, { createContext, useState, useEffect, useContext } from 'react';
import { storageService } from '../services/storageService';
import { authService } from '../services/authService';

interface UserProfile {
  id?: string;
  name: string;
  email: string;
  profileCompleted?: boolean;
  height?: number;
  weight?: number;
  bodyType?: string;
  stylePreferences?: string[];
  location?: string;
  createdAt?: string;
  age?: number;
  wardrobeSize?: string;
}

interface AuthContextType {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  updateProfile: (profileData: Partial<UserProfile>) => Promise<void>;
  fetchProfile: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Load session from secure storage on mount
  useEffect(() => {
    async function loadSession() {
      try {
        const storedToken = await storageService.loadToken();
        const storedUser = await storageService.loadUser();
        
        if (storedToken && storedUser) {
          setToken(storedToken);
          setUser(storedUser);
          
          // Fetch latest profile silently in background
          try {
            const freshData = await authService.getProfile();
            if (freshData?.user) {
              setUser(freshData.user);
              await storageService.saveUser(freshData.user);
            }
          } catch (fetchError) {
            console.error('Error fetching latest profile in background:', fetchError);
          }
        }
      } catch (error) {
        console.error('Error restoring session from storage:', error);
      } finally {
        setIsLoading(false);
      }
    }
    loadSession();
  }, []);

  const fetchProfile = async () => {
    try {
      const data = await authService.getProfile();
      if (data?.user) {
        setUser(data.user);
        await storageService.saveUser(data.user);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      throw error;
    }
  };

  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      const data = await authService.login(email, password);
      
      // Save credentials to secure storage
      await storageService.saveToken(data.token);
      await storageService.saveUser(data.user);
      
      setToken(data.token);
      setUser(data.user);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (name: string, email: string, password: string) => {
    try {
      setIsLoading(true);
      const data = await authService.signup(name, email, password);
      
      // Save credentials to secure storage
      await storageService.saveToken(data.token);
      await storageService.saveUser(data.user);
      
      setToken(data.token);
      setUser(data.user);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateProfile = async (profileData: Partial<UserProfile>) => {
    try {
      setIsLoading(true);
      const data = await authService.updateProfile(profileData);
      
      // Update local storage and in-memory state with the updated user info
      const mergedUser = { ...user, ...data.user };
      await storageService.saveUser(mergedUser);
      setUser(mergedUser);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      setIsLoading(true);
      await storageService.clearAll();
      setToken(null);
      setUser(null);
    } catch (error) {
      console.error('Error logging out:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token,
        isLoading,
        login,
        signup,
        updateProfile,
        fetchProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
