import React, { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import Svg, { G, Circle } from 'react-native-svg';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import ScreenContainer from '../../components/ScreenContainer';
import AppHeader from '../../components/AppHeader';
import { useAuth } from '../../context/AuthContext';
import weatherService, { WeatherData } from '../../services/weatherService';

const { width } = Dimensions.get('window');
const SCREEN_PADDING = 24;
const CARD_RADIUS = 24;
const SECTION_SPACING = 24;

// Reusable Components
const SectionTitle = ({ title }: { title: string }) => (
  <Text style={styles.sectionTitle}>{title}</Text>
);

const IconButton = ({ name, color, size = 24 }: { name: any; color: string; size?: number }) => (
  <View style={[styles.iconContainer, { backgroundColor: `${color}15` }]}>
    <MaterialCommunityIcons name={name} size={size} color={color} />
  </View>
);

const QuickActionCard = ({ icon, title, color, onPress }: { icon: any; title: string; color: string; onPress?: () => void }) => (
  <TouchableOpacity style={styles.quickActionCard} activeOpacity={0.7} onPress={onPress}>
    <View style={[styles.quickActionIconWrapper, { backgroundColor: `${color}15` }]}>
      <MaterialCommunityIcons name={icon} size={28} color={color} />
    </View>
    <Text style={styles.quickActionText} numberOfLines={2}>{title}</Text>
  </TouchableOpacity>
);


interface ChartData {
  label: string;
  percentage: number;
  color: string;
}

const DonutChart = ({ size, strokeWidth, data }: { size: number; strokeWidth: number; data: ChartData[] }) => {
  const radius = (size - strokeWidth) / 2;
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;
  let currentOffset = 0;

  return (
    <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <G rotation="-90" origin={`${center}, ${center}`}>
          {data.map((item, index) => {
            const strokeDasharray = (item.percentage / 100) * circumference;
            const strokeDashoffset = circumference - strokeDasharray;
            const rotation = (currentOffset / 100) * 360;
            currentOffset += item.percentage;

            return (
              <Circle
                key={index}
                cx={center}
                cy={center}
                r={radius}
                stroke={item.color}
                strokeWidth={strokeWidth}
                strokeDasharray={`${strokeDasharray} ${circumference}`}
                strokeDashoffset={0}
                strokeLinecap="round"
                fill="transparent"
                transform={`rotate(${rotation}, ${center}, ${center})`}
              />
            );
          })}
        </G>
      </Svg>
      <View style={styles.donutHoleAbsolute}>
        <MaterialCommunityIcons name="human-female" size={size * 0.25} color="#8B5CF6" />
      </View>
    </View>
  );
};


export default function AuraFitDashboard({ navigation }: any) {
  const { user, wardrobe, outfits, planner, isDataLoading } = useAuth();
  const firstName = user?.name?.split(' ')[0] || 'Friend';

  const [isWeatherLoading, setIsWeatherLoading] = useState(true);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

  const fetchWeatherOnly = async () => {
    try {
      setIsWeatherLoading(true);
      const weather = await weatherService.getWeather();
      setWeatherData(weather);
    } catch (e) {
      console.log('Dashboard weather fetch error:', e);
    } finally {
      setIsWeatherLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchWeatherOnly();
    }, [])
  );
  
  const isLoading = isDataLoading;
  const outfitCount = outfits.length;

  const totalItems = wardrobe.length;
  const categories = {
    Tops: wardrobe.filter(i => i.category?.toLowerCase() === 'tops' || i.category?.toLowerCase() === 'shirts' || i.category?.toLowerCase() === 't-shirts').length,
    Bottoms: wardrobe.filter(i => i.category?.toLowerCase() === 'bottoms' || i.category?.toLowerCase() === 'pants' || i.category?.toLowerCase() === 'shorts' || i.category?.toLowerCase() === 'jeans').length,
    Dresses: wardrobe.filter(i => i.category?.toLowerCase() === 'dresses' || i.category?.toLowerCase() === 'suits').length,
    Shoes: wardrobe.filter(i => i.category?.toLowerCase() === 'shoes' || i.category?.toLowerCase() === 'sneakers' || i.category?.toLowerCase() === 'boots').length,
    Accessories: wardrobe.filter(i => i.category?.toLowerCase() === 'accessories' || i.category?.toLowerCase() === 'jewelry' || i.category?.toLowerCase() === 'bags').length,
  };

  const chartData: ChartData[] = totalItems > 0 ? [
    { label: 'Tops', percentage: (categories.Tops / totalItems) * 100, color: '#8B5CF6' },
    { label: 'Bottoms', percentage: (categories.Bottoms / totalItems) * 100, color: '#EC4899' },
    { label: 'Dresses', percentage: (categories.Dresses / totalItems) * 100, color: '#F59E0B' },
    { label: 'Shoes', percentage: (categories.Shoes / totalItems) * 100, color: '#3B82F6' },
    { label: 'Accessories', percentage: (categories.Accessories / totalItems) * 100, color: '#10B981' },
  ].filter(c => c.percentage > 0) : [];

  return (
    <ScreenContainer style={styles.container}>
      <AppHeader
        showLogo={true}
        showNotification={true}
        hasNotificationDot={true}
        showAvatar={true}
        onAvatarPress={() => navigation.navigate('ProfileTab')}
      />
      
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Banner */}
        <LinearGradient
          colors={['#E9D5FF', '#FBCFE8']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroBanner}
        >
          <View style={styles.heroContent}>
            <Text style={styles.heroGreeting}>Good Morning, {firstName}! ✨</Text>
            <Text style={styles.heroTitle}>What's the plan for today?</Text>
            <Text style={styles.heroSubtitle}>Let AI help you look your best, every day.</Text>
            <TouchableOpacity style={styles.heroCta} onPress={() => navigation.navigate('GenerateTab')}>
              <LinearGradient
                colors={['#8B5CF6', '#D946EF']}
                style={styles.heroCtaGradient}
              >
                <MaterialCommunityIcons name="star-four-points" size={16} color="white" />
                <Text style={styles.heroCtaText}>Generate Outfit</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
          <View style={styles.heroImageContainer}>
             <MaterialCommunityIcons name="wardrobe-outline" size={120} color="#8B5CF6" opacity={0.2} />
             {/* Note: In production replace with actual 3D illustration asset */}
          </View>
        </LinearGradient>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          {isLoading ? (
            <View style={[styles.card, { flex: 1, height: 250, justifyContent: 'center', alignItems: 'center', width: '100%' }]}>
               <ActivityIndicator size="large" color="#8B5CF6" />
               <Text style={{ marginTop: 16, color: '#9CA3AF', fontSize: 14 }}>Loading your style data...</Text>
            </View>
          ) : (
            <>
              {/* Wardrobe Review */}
              <View style={[styles.card, styles.statsCard]}>
            <SectionTitle title="Wardrobe Review" />
            <View style={styles.wardrobeMain}>
              <View style={styles.wardrobeIconBg}>
                 <MaterialCommunityIcons name="wardrobe" size={32} color="#8B5CF6" />
              </View>
              <View>
                <Text style={styles.wardrobeCount}>{isLoading ? '-' : totalItems}</Text>
                <Text style={styles.wardrobeLabel}>Total Items</Text>
              </View>
            </View>
            <View style={styles.wardrobeGrid}>
              {[
                { label: 'Tops', count: categories.Tops, icon: 'tshirt-crew', color: '#A78BFA' },
                { label: 'Bottoms', count: categories.Bottoms, icon: 'human-male-height', color: '#F472B6' },
                { label: 'Dresses', count: categories.Dresses, icon: 'human-female', color: '#FBBF24' },
                { label: 'Shoes', count: categories.Shoes, icon: 'shoe-formal', color: '#60A5FA' },
                { label: 'Acc.', count: categories.Accessories, icon: 'bag-personal', color: '#34D399' }
              ].map((item, idx) => (
                <View key={idx} style={styles.miniStat}>
                  <MaterialCommunityIcons name={item.icon as any} size={18} color={item.color} />
                  <Text style={styles.miniStatCount}>{isLoading ? '-' : item.count}</Text>
                  <Text style={styles.miniStatLabel}>{item.label}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Outfit Overview */}
          <View style={[styles.card, styles.statsCard]}>
            <SectionTitle title="Outfit Overview" />
            {totalItems > 0 ? (
              <DonutChart size={110} strokeWidth={15} data={chartData} />
            ) : (
              <View style={{ height: 110, justifyContent: 'center', alignItems: 'center' }}>
                <MaterialCommunityIcons name="wardrobe-outline" size={40} color="#D1D5DB" />
                <Text style={{ marginTop: 8, fontSize: 12, color: '#9CA3AF' }}>Wardrobe Empty</Text>
              </View>
            )}
            <TouchableOpacity style={styles.viewDetailsBtn} onPress={() => navigation.navigate('WardrobeTab')}>
              <Text style={styles.viewDetailsText}>View Details</Text>
              <MaterialCommunityIcons name="chevron-right" size={20} color="#8B5CF6" />
            </TouchableOpacity>
          </View>
          </>
          )}
        </View>

        {/* Weather Card */}
        <View style={[styles.card, styles.weatherCard]}>
          {weatherData?.permissionDenied ? (
            <View style={{ padding: 16, alignItems: 'center', justifyContent: 'center', width: '100%' }}>
               <MaterialCommunityIcons name="map-marker-off-outline" size={40} color="#9CA3AF" />
               <Text style={{ marginTop: 8, fontSize: 14, color: '#6B7280', textAlign: 'center' }}>Location permission required for live weather.</Text>
               <TouchableOpacity 
                  style={{ marginTop: 12, backgroundColor: '#8B5CF6', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 }}
                  onPress={async () => {
                     setIsWeatherLoading(true);
                     const w = await weatherService.requestPermissionAndGetWeather();
                     setWeatherData(w);
                     setIsWeatherLoading(false);
                  }}
               >
                 <Text style={{ color: 'white', fontWeight: 'bold' }}>Enable Location</Text>
               </TouchableOpacity>
            </View>
          ) : weatherData?.error ? (
            <View style={{ padding: 16, alignItems: 'center', justifyContent: 'center', width: '100%' }}>
               <MaterialCommunityIcons name="cloud-off-outline" size={40} color="#9CA3AF" />
               <Text style={{ marginTop: 8, fontSize: 14, color: '#6B7280', textAlign: 'center', marginHorizontal: 20 }}>
                 {weatherData.error}
               </Text>
               <TouchableOpacity 
                  style={{ marginTop: 12, backgroundColor: '#8B5CF6', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 }}
                  onPress={async () => {
                     setIsWeatherLoading(true);
                     const w = await weatherService.getWeather(true);
                     setWeatherData(w);
                     setIsWeatherLoading(false);
                  }}
               >
                 <Text style={{ color: 'white', fontWeight: 'bold' }}>Retry</Text>
               </TouchableOpacity>
            </View>
          ) : (
            <>
              <View style={styles.weatherLeft}>
                <MaterialCommunityIcons name={weatherData?.condition.includes('Rain') ? 'weather-rainy' : 'weather-partly-cloudy'} size={48} color={weatherData?.condition.includes('Rain') ? '#60A5FA' : '#FBBF24'} />
                <View style={styles.weatherInfo}>
                  <Text style={styles.temperature}>{weatherData?.temperature !== undefined ? `${weatherData.temperature}°C` : (isWeatherLoading ? '--°C' : 'N/A')}</Text>
                  <Text style={styles.condition}>{weatherData?.condition || (isWeatherLoading ? 'Loading...' : 'N/A')}</Text>
                </View>
              </View>
              <View style={styles.weatherDivider} />
              <View style={styles.weatherRight}>
                <View style={styles.weatherDetail}>
                  <MaterialCommunityIcons name="water-outline" size={16} color="#8B5CF6" />
                  <Text style={styles.weatherDetailLabel}>Humidity</Text>
                  <Text style={styles.weatherDetailValue}>{weatherData?.humidity !== undefined ? `${weatherData.humidity}%` : '--'}</Text>
                </View>
                <View style={styles.weatherDetail}>
                  <MaterialCommunityIcons name="weather-windy" size={16} color="#8B5CF6" />
                  <Text style={styles.weatherDetailLabel}>Wind</Text>
                  <Text style={styles.weatherDetailValue}>{weatherData?.windSpeed !== undefined ? `${weatherData.windSpeed} km/h` : '--'}</Text>
                </View>
                <View style={styles.weatherDetail}>
                  <MaterialCommunityIcons name="thermometer" size={16} color="#8B5CF6" />
                  <Text style={styles.weatherDetailLabel}>Feels Like</Text>
                  <Text style={styles.weatherDetailValue}>{weatherData?.feelsLike !== undefined ? `${weatherData.feelsLike}°C` : '--'}</Text>
                </View>
              </View>
            </>
          )}
        </View>

        {/* Quick Actions */}
        <SectionTitle title="Quick Actions" />
        <View style={styles.quickActionGrid}>
          <QuickActionCard icon="star-four-points" title="Generate Outfit" color="#8B5CF6" onPress={() => navigation.navigate('GenerateTab')} />
          <QuickActionCard icon="wardrobe" title="My Wardrobe" color="#EC4899" onPress={() => navigation.navigate('WardrobeTab')} />
          <QuickActionCard icon="calendar-week" title="Weekly Planner" color="#FBBF24" onPress={() => navigation.navigate('PlannerTab')} />
          <QuickActionCard icon="history" title="Outfit History" color="#3B82F6" onPress={() => navigation.navigate('OutfitHistory')} />
          <QuickActionCard icon="archive-cog-outline" title="Manage Items" color="#A78BFA" onPress={() => navigation.navigate('WardrobeTab')} />
          <QuickActionCard icon="heart-outline" title="Saved Looks" color="#10B981" onPress={() => navigation.navigate('OutfitHistory')} />
          <QuickActionCard icon="cog" title="Settings" color="#D946EF" onPress={() => navigation.navigate('Settings')} />
          <QuickActionCard icon="gift-outline" title="Style Inspo" color="#F97316" onPress={() => navigation.navigate('GenerateTab')} />
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: Platform.OS === 'android' ? 40 : 10,
    paddingBottom: 10,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoWrapper: {
    marginRight: 10,
  },
  headerLogo: {
    width: 36,
    height: 36,
  },
  brandName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1F2937',
    letterSpacing: -0.5,
  },
  brandNameAi: {
    color: '#EC4899',
  },
  brandTagline: {
    fontSize: 9,
    fontWeight: '700',
    color: '#6B7280',
    letterSpacing: 1.5,
    marginTop: -2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    padding: 8,
    marginRight: 8,
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
    borderWidth: 1.5,
    borderColor: 'white',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E5E7EB',
  },
  scrollContent: {
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: 10,
  },
  heroBanner: {
    width: '100%',
    borderRadius: CARD_RADIUS,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SECTION_SPACING,
    ...Platform.select({
      ios: { shadowColor: '#8B5CF6', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.1, shadowRadius: 20 },
      android: { elevation: 8 },
    }),
  },
  heroContent: {
    flex: 1,
    zIndex: 2,
  },
  heroGreeting: {
    fontSize: 14,
    color: '#6D28D9',
    fontWeight: '600',
    marginBottom: 8,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1F2937',
    lineHeight: 34,
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 20,
    opacity: 0.8,
  },
  heroCta: {
    alignSelf: 'flex-start',
  },
  heroCtaGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 16,
  },
  heroCtaText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 15,
    marginLeft: 8,
  },
  heroImageContainer: {
    position: 'absolute',
    right: 10,
    bottom: -10,
    opacity: 0.9,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SECTION_SPACING,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: CARD_RADIUS,
    padding: 20,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.03, shadowRadius: 10 },
      android: { elevation: 2 },
    }),
  },
  statsCard: {
    width: (width - SCREEN_PADDING * 2 - 16) / 2,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 16,
  },
  wardrobeMain: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  wardrobeIconBg: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#F3E8FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  wardrobeCount: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1F2937',
  },
  wardrobeLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  wardrobeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  miniStat: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 12,
  },
  miniStatCount: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1F2937',
    marginTop: 4,
  },
  miniStatLabel: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: '600',
    textAlign: 'center',
  },
  chartPlaceholder: {
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 8,
    borderColor: '#F3F4F6',
    borderRadius: 50,
    marginVertical: 10,
  },
  donutHoleAbsolute: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  justifyContent: 'center',
  alignItems: 'center',
},
  donutHole: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chartLegend: {
    marginTop: 8,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  legendText: {
    fontSize: 10,
    color: '#4B5563',
    fontWeight: '600',
  },
  viewDetailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  viewDetailsText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B5CF6',
  },
  weatherCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 24,
    marginBottom: SECTION_SPACING,
    backgroundColor: '#F9FAFB',
  },
  weatherLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  weatherInfo: {
    marginLeft: 16,
  },
  temperature: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1F2937',
  },
  condition: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '600',
  },
  weatherDivider: {
    width: 1,
    height: '100%',
    backgroundColor: '#E5E7EB',
    marginHorizontal: 20,
  },
  weatherRight: {
    flex: 1,
  },
  weatherDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  weatherDetailLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
    flex: 1,
    marginLeft: 8,
  },
  weatherDetailValue: {
    fontSize: 12,
    color: '#1F2937',
    fontWeight: '700',
  },
  quickActionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: (width - SCREEN_PADDING * 2 - 48) / 4,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 12,
    alignItems: 'center',
    marginBottom: 16,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5 },
      android: { elevation: 2 },
    }),
  },
  quickActionIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#374151',
    textAlign: 'center',
    lineHeight: 12,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 90,
    backgroundColor: 'white',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 25,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  navItemCentral: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginTop: -30,
  },
  centralButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: { shadowColor: '#8B5CF6', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 10 },
      android: { elevation: 10 },
    }),
  },
  navText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#9CA3AF',
    marginTop: 4,
  },
  activeIndicator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#8B5CF6',
    marginTop: 4,
  },
  iconContainer: {
    padding: 10,
    borderRadius: 12,
  },
});
