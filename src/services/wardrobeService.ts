import api from './api';
import { Platform } from 'react-native';

export interface ClothingItem {
  _id: string;
  user: string;
  image: string;
  name: string;
  category: string;
  color: string;
  occasion?: string;
  season?: string;
  notes?: string;
  subCategory?: string;
  colors?: string[];
  pattern?: string;
  fabric?: string;
  sleeve?: string;
  neck?: string;
  fit?: string;
  length?: string;
  style?: string;
  brand?: string;
  description?: string;
  confidence?: number;
  aiGenerated?: boolean;
  verifiedByUser?: boolean;
  isFavorite?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export const wardrobeService = {
  /**
   * Fetch all clothing items for the authenticated user
   */
  async getWardrobe(): Promise<ClothingItem[]> {
    try {
      const response = await api.get('/api/clothes');
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to fetch wardrobe.';
      throw new Error(message);
    }
  },

  /**
   * Add a new clothing item (supports multipart form data)
   */
  async addClothing(data: any): Promise<{ message: string; clothingItem: ClothingItem }> {
    try {
      const formData = new FormData();
      
      Object.keys(data).forEach(key => {
        if (key === 'image' && data[key]) {
          const uri = data[key];
          const filename = uri.split('/').pop() || 'upload.jpg';
          const match = /\.(\w+)$/.exec(filename);
          const type = match ? `image/${match[1]}` : `image/jpeg`;
          
          formData.append('image', {
            uri: Platform.OS === 'ios' ? uri.replace('file://', '') : uri,
            name: filename,
            type
          } as any);
        } else if (key === 'colors' && Array.isArray(data[key])) {
          formData.append(key, JSON.stringify(data[key]));
        } else if (data[key] !== undefined && data[key] !== null) {
          formData.append(key, String(data[key]));
        }
      });

      const response = await api.post('/api/clothes', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to add clothing item.';
      throw new Error(message);
    }
  },

  /**
   * Update an existing clothing item
   */
  async updateClothing(id: string, data: any): Promise<{ message: string; updatedItem: ClothingItem }> {
    try {
      const formData = new FormData();
      
      Object.keys(data).forEach(key => {
        if (key === 'image' && data[key] && !data[key].startsWith('http')) {
          const uri = data[key];
          const filename = uri.split('/').pop() || 'upload.jpg';
          const match = /\.(\w+)$/.exec(filename);
          const type = match ? `image/${match[1]}` : `image/jpeg`;
          
          formData.append('image', {
            uri: Platform.OS === 'ios' ? uri.replace('file://', '') : uri,
            name: filename,
            type
          } as any);
        } else if (key === 'colors' && Array.isArray(data[key])) {
          formData.append(key, JSON.stringify(data[key]));
        } else if (key !== 'image' && data[key] !== undefined && data[key] !== null) {
          formData.append(key, String(data[key]));
        }
      });

      const response = await api.put(`/api/clothes/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to update clothing item.';
      throw new Error(message);
    }
  },

  /**
   * Delete a clothing item
   */
  async deleteClothing(id: string): Promise<{ message: string }> {
    try {
      const response = await api.delete(`/api/clothes/${id}`);
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to delete clothing item.';
      throw new Error(message);
    }
  }
};

export default wardrobeService;
