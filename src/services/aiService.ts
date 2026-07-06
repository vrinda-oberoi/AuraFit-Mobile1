import api from './api';

export interface AIAnalysisResult {
  category: string;
  subCategory: string;
  colors: string[];
  pattern: string;
  fabric: string;
  sleeve: string;
  neck: string;
  fit: string;
  length: string;
  style: string;
  brand: string;
  description: string;
  confidence: number;
}

class AIService {
  async analyzeClothingImage(imageUri: string): Promise<AIAnalysisResult> {
    try {
      const formData = new FormData();
      
      const localUri = imageUri;
      const filename = localUri.split('/').pop() || 'image.jpg';
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : 'image/jpeg';
      
      formData.append('image', {
        uri: localUri,
        name: filename,
        type,
      } as any);

      const response = await api.post('/api/ai/analyze-clothing', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (!response.data.success) {
        throw new Error(response.data.message || 'Analysis failed.');
      }

      return response.data.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || error.message || 'Failed to analyze clothing.');
    }
  }
}

export default new AIService();
