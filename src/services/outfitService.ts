import api from './api';
import { ClothingItem } from './wardrobeService';

export interface OutfitGenerationRequest {
  occasion?: string;
  weather?: string;
  temperature?: string;
  preferences?: string;
  regenerateItem?: string; // 'top' | 'bottom' | 'shoes' | 'accessories' | 'outerwear'
  existingOutfit?: any;
}

export interface GeneratedOutfit {
  top?: { clothingItem: ClothingItem; matchScore: number; explanation: string } | null;
  bottom?: { clothingItem: ClothingItem; matchScore: number; explanation: string } | null;
  shoes?: { clothingItem: ClothingItem; matchScore: number; explanation: string } | null;
  accessories?: { clothingItem: ClothingItem; matchScore: number; explanation: string } | null;
  outerwear?: { clothingItem: ClothingItem; matchScore: number; explanation: string } | null;
}

export interface OutfitAnalysis {
  occasionMatch: number;
  weatherMatch: number;
  styleMatch: number;
  overallScore: number;
  summary: string;
}

export interface OutfitGenerationResponse {
  outfit: GeneratedOutfit;
  analysis: OutfitAnalysis;
}

class OutfitService {
  /**
   * Generates a new outfit based on preferences.
   */
  async generateOutfit(params: OutfitGenerationRequest): Promise<OutfitGenerationResponse> {
    try {
      const response = await api.post('/api/ai/generate', params);
      return response.data.data;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to generate outfit.';
      throw new Error(message);
    }
  }

  /**
   * Saves a generated outfit to the backend.
   */
  async saveOutfit(outfitData: any): Promise<any> {
    try {
      const response = await api.post('/api/outfits', outfitData);
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to save outfit.';
      throw new Error(message);
    }
  }

  /**
   * Gets all saved outfits (with optional pagination).
   */
  async getOutfits(page: number = 1, limit: number = 50): Promise<any[]> {
    try {
      const response = await api.get(`/api/outfits?page=${page}&limit=${limit}`);
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to fetch outfits.';
      throw new Error(message);
    }
  }

  /**
   * Deletes a saved outfit.
   */
  async deleteOutfit(id: string): Promise<any> {
    try {
      const response = await api.delete(`/api/outfits/${id}`);
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to delete outfit.';
      throw new Error(message);
    }
  }

  /**
   * Toggles the favorite status of a saved outfit.
   */
  async toggleFavoriteOutfit(id: string): Promise<any> {
    try {
      const response = await api.put(`/api/outfits/${id}/favorite`);
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to toggle favorite.';
      throw new Error(message);
    }
  }

  /**
   * Updates an existing outfit (e.g. rename).
   */
  async updateOutfit(id: string, payload: { name?: string }): Promise<any> {
    try {
      const response = await api.put(`/api/outfits/${id}`, payload);
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to update outfit.';
      throw new Error(message);
    }
  }
}

export default new OutfitService();
