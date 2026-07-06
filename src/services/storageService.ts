import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'AuraFit_JWT_Token';
const USER_KEY = 'AuraFit_User_Profile';

export const storageService = {
  /**
   * Save JWT token securely
   */
  async saveToken(token: string): Promise<void> {
    try {
      await SecureStore.setItemAsync(TOKEN_KEY, token);
    } catch (error) {
      console.error('Error saving auth token securely:', error);
    }
  },

  /**
   * Load securely stored JWT token
   */
  async loadToken(): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync(TOKEN_KEY);
    } catch (error) {
      console.error('Error loading auth token securely:', error);
      return null;
    }
  },

  /**
   * Delete stored JWT token
   */
  async deleteToken(): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(TOKEN_KEY);
    } catch (error) {
      console.error('Error deleting auth token securely:', error);
    }
  },

  /**
   * Save user profile details
   */
  async saveUser(user: any): Promise<void> {
    try {
      const userStr = JSON.stringify(user);
      await SecureStore.setItemAsync(USER_KEY, userStr);
    } catch (error) {
      console.error('Error saving user profile securely:', error);
    }
  },

  /**
   * Load saved user profile details
   */
  async loadUser(): Promise<any | null> {
    try {
      const userStr = await SecureStore.getItemAsync(USER_KEY);
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      console.error('Error loading user profile securely:', error);
      return null;
    }
  },

  /**
   * Delete saved user profile details
   */
  async deleteUser(): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(USER_KEY);
    } catch (error) {
      console.error('Error deleting user profile securely:', error);
    }
  },

  /**
   * Clear all authentication data
   */
  async clearAll(): Promise<void> {
    try {
      await Promise.all([
        SecureStore.deleteItemAsync(TOKEN_KEY),
        SecureStore.deleteItemAsync(USER_KEY),
      ]);
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  }
};
