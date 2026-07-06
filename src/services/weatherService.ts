import * as Location from 'expo-location';

export interface WeatherData {
  temperature: number;
  condition: string;
  locationName: string;
  humidity: number;
  windSpeed: number;
  feelsLike: number;
  permissionDenied?: boolean;
  error?: string;
}

const WEATHER_CACHE_KEY = 'aura_weather_cache';
const CACHE_DURATION = 15 * 60 * 1000; // 15 minutes

let cachedWeather: { data: WeatherData; timestamp: number } | null = null;

// WMO Weather interpretation codes (https://open-meteo.com/en/docs)
const getWeatherCondition = (code: number): string => {
  if (code === 0) return 'Clear';
  if (code === 1 || code === 2 || code === 3) return 'Partly Cloudy';
  if (code >= 45 && code <= 48) return 'Foggy';
  if (code >= 51 && code <= 55) return 'Drizzle';
  if (code >= 61 && code <= 67) return 'Rain';
  if (code >= 71 && code <= 77) return 'Snow';
  if (code >= 80 && code <= 82) return 'Rain Showers';
  if (code >= 95) return 'Thunderstorm';
  return 'Cloudy';
};

class WeatherService {
  async getWeather(forceRefresh = false): Promise<WeatherData | null> {
    try {
      if (!forceRefresh && cachedWeather && (Date.now() - cachedWeather.timestamp < CACHE_DURATION)) {
        return cachedWeather.data;
      }

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        return {
          temperature: 0,
          condition: '',
          locationName: '',
          humidity: 0,
          windSpeed: 0,
          feelsLike: 0,
          permissionDenied: true
        };
      }
      
      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;
      
      // Use Open-Meteo free API (no key required)
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`;
      
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to fetch weather data');
      }

      const data = await response.json();
      const current = data.current;

      const weatherData: WeatherData = {
        temperature: Math.round(current.temperature_2m),
        condition: getWeatherCondition(current.weather_code),
        locationName: 'Current Location',
        humidity: Math.round(current.relative_humidity_2m),
        windSpeed: Math.round(current.wind_speed_10m),
        feelsLike: Math.round(current.apparent_temperature)
      };

      cachedWeather = {
        data: weatherData,
        timestamp: Date.now()
      };

      return weatherData;
    } catch (error: any) {
      console.log('Location/Weather error:', error);
      return {
        temperature: 0,
        condition: '',
        locationName: '',
        humidity: 0,
        windSpeed: 0,
        feelsLike: 0,
        error: error.message || 'Failed to fetch weather'
      };
    }
  }

  async requestPermissionAndGetWeather(): Promise<WeatherData | null> {
    return this.getWeather(true);
  }
}

export default new WeatherService();
