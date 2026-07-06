import api from './api';

export interface UpdateProfileData {
  name?: string;
  height?: number;
  weight?: number;
  bodyType?: string;
  stylePreferences?: string[];
  location?: string;
  age?: number;
  wardrobeSize?: string;
}

export const authService = {
  /**
   * Log in user with email and password
   */
  async login(email: string, password: string) {
    try {
      const response = await api.post('/api/auth/login', { email, password });
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to login. Please check your credentials.';
      throw new Error(message);
    }
  },

  /**
   * Register a new user
   */
  async signup(name: string, email: string, password: string) {
    try {
      const response = await api.post('/api/auth/signup', { name, email, password });
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to sign up. Email may already be in use.';
      throw new Error(message);
    }
  },

  /**
   * Update user style and measurement preferences
   */
  async updateProfile(profileData: UpdateProfileData) {
    try {
      const response = await api.put('/api/users/profile', profileData);
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to update style profile.';
      throw new Error(message);
    }
  },

  /**
   * Get user profile details
   */
  async getProfile() {
    try {
      const response = await api.get('/api/users/profile');
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to get profile.';
      throw new Error(message);
    }
  },

  /**
   * Change user password
   */
  async changePassword(oldPassword: string, newPassword: string) {
    try {
      const response = await api.put('/api/auth/password', { oldPassword, newPassword });
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to change password.';
      throw new Error(message);
    }
  },

  /**
   * Delete user account permanently
   */
  async deleteAccount() {
    try {
      const response = await api.delete('/api/users/profile');
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to delete account.';
      throw new Error(message);
    }
  }
};
export default authService;
