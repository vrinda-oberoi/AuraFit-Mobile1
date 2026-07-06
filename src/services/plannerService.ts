import api from './api';

export interface PlannerDay {
  _id: string;
  date: string;
  dayOfWeek: string;
  status: 'Planned' | 'Worn' | 'Skipped' | 'Changed';
  occasion: string;
  weather: string;
  notes: string;
  outfit: any;
}

export interface Planner {
  _id: string;
  weekStartDate: string;
  days: PlannerDay[];
}

class PlannerService {
  async getPlanner(): Promise<Planner> {
    try {
      const response = await api.get('/api/planner');
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to fetch planner.');
    }
  }

  async updateDay(date: string, data: Partial<PlannerDay>): Promise<Planner> {
    try {
      const response = await api.put('/api/planner/day', { date, ...data });
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to update day.');
    }
  }

  async clearDay(date: string): Promise<Planner> {
    try {
      // Sending DELETE request with data in config
      const response = await api.delete('/api/planner/day', { data: { date } });
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to clear day.');
    }
  }

  async generateWeek(weatherForecast?: string[]): Promise<Planner> {
    try {
      const response = await api.post('/api/planner/generate', { weatherForecast });
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to generate week.');
    }
  }
}

export default new PlannerService();
