import React, { useState, useEffect } from 'react';
import * as Location from 'expo-location';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Dimensions,
  Platform,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import ScreenContainer from '../../components/ScreenContainer';
import AppHeader from '../../components/AppHeader';
import aiService from '../../services/aiService';
import weatherService from '../../services/weatherService';

const { width } = Dimensions.get('window');
const SCREEN_PADDING = 24;
const CARD_RADIUS = 24;

// --- Reusable Components ---

const SectionHeader = ({ title, showRight }: { title: string; showRight?: React.ReactNode }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {showRight && showRight}
  </View>
);

const OptionCard = ({ icon, title, isSelected, onPress }: any) => (
  <TouchableOpacity 
    style={[styles.optionCard, isSelected && styles.optionCardSelected]} 
    onPress={onPress}
    activeOpacity={0.7}
  >
    <View style={[styles.optionIconWrapper, isSelected && styles.optionIconWrapperSelected]}>
      <MaterialCommunityIcons 
        name={icon} 
        size={28} 
        color={isSelected ? '#8B5CF6' : '#6B7280'} 
      />
    </View>
    <Text style={[styles.optionTitle, isSelected && styles.optionTitleSelected]}>{title}</Text>
  </TouchableOpacity>
);

const WeatherCard = ({ icon, title, isSelected, onPress }: any) => (
  <TouchableOpacity 
    style={[styles.weatherCard, isSelected && styles.weatherCardSelected]} 
    onPress={onPress}
    activeOpacity={0.7}
  >
    <View style={[styles.weatherIconCircle, isSelected && styles.weatherIconCircleSelected]}>
       <MaterialCommunityIcons 
         name={icon} 
         size={22} 
         color={isSelected ? 'white' : '#8B5CF6'} 
       />
    </View>
    <Text style={[styles.weatherTitle, isSelected && styles.weatherTitleSelected]}>{title}</Text>
  </TouchableOpacity>
);

const MoodChip = ({ label, isSelected, onPress }: any) => (
  <TouchableOpacity 
    style={[styles.moodChip, isSelected && styles.moodChipSelected]} 
    onPress={onPress}
    activeOpacity={0.8}
  >
    <MaterialCommunityIcons 
      name={isSelected ? "star-four-points" : "star-outline"} 
      size={14} 
      color={isSelected ? "#8B5CF6" : "#6B7280"} 
      style={{ marginRight: 6 }}
    />
    <Text style={[styles.moodText, isSelected && styles.moodTextSelected]}>{label}</Text>
  </TouchableOpacity>
);

// --- Main Screen ---

export default function GenerateOutfitScreen({ navigation }: any) {
  const [occasion, setOccasion] = useState('Casual');
  const [weather, setWeather] = useState('Auto Detect');
  const [mood, setMood] = useState('Elegant');
  const [destination, setDestination] = useState('');
  const [preferences, setPreferences] = useState('');

  const [isDetecting, setIsDetecting] = useState(false);
  const [detectedTemp, setDetectedTemp] = useState('');
  const [detectedCondition, setDetectedCondition] = useState('');
  const [locationName, setLocationName] = useState('');

  const handleAutoDetect = async () => {
    setWeather('Auto Detect');
    setIsDetecting(true);
    try {
      const data = await weatherService.getWeather();
      if (data) {
         setDetectedTemp(`${data.temperature}°C`);
         setDetectedCondition(data.condition);
         setLocationName(data.locationName);
      } else {
         setWeather('Warm'); // fallback
      }
    } catch (error) {
      console.log('Location error:', error);
      setWeather('Warm'); // fallback
    } finally {
      setIsDetecting(false);
    }
  };

  useEffect(() => {
    if (weather === 'Auto Detect') {
      handleAutoDetect();
    }
  }, []);

  return (
    <ScreenContainer style={styles.container}>
      <AppHeader
        showNotificationLeft={true}
        hasNotificationDot={true}
        showLogo={true}
        showAvatar={true}
        onAvatarPress={() => navigation.navigate('ProfileTab')}
      />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>Generate an Outfit</Text>
            <Text style={styles.heroSubtitle}>
              Tell us the vibe and we'll put everything together from your wardrobe.
            </Text>
          </View>
          <View style={styles.heroImageWrapper}>
            <MaterialCommunityIcons name="wardrobe-outline" size={100} color="#8B5CF6" opacity={0.15} />
            {/* Note: In production replace with official luxury wardrobe illustration asset */}
          </View>
        </View>

        {/* 1. OCCASION */}
        <SectionHeader title="1. OCCASION" />
        <View style={styles.optionsGrid}>
          {[
            { id: 'Casual', icon: 'tshirt-crew', label: 'Casual' },
            { id: 'Formal', icon: 'tie', label: 'Formal' },
            { id: 'Party', icon: 'party-popper', label: 'Party' },
            { id: 'Office', icon: 'briefcase-outline', label: 'Office' },
            { id: 'College', icon: 'school-outline', label: 'College' },
            { id: 'Travel', icon: 'airplane-takeoff', label: 'Travel' }
          ].map((item) => (
            <OptionCard 
              key={item.id}
              icon={item.icon}
              title={item.label}
              isSelected={occasion === item.id}
              onPress={() => setOccasion(item.id)}
            />
          ))}
        </View>

        {/* 2. DESTINATION */}
        <SectionHeader title="2. DESTINATION (OPTIONAL)" />
        <View style={styles.inputContainer}>
          <MaterialCommunityIcons name="map-marker-outline" size={20} color="#9CA3AF" style={styles.inputIcon} />
          <TextInput 
            style={styles.textInput}
            placeholder="e.g. Mumbai, Delhi, Paris"
            placeholderTextColor="#9CA3AF"
            value={destination}
            onChangeText={setDestination}
          />
        </View>

        {/* 3. WEATHER */}
        <SectionHeader 
          title="3. WEATHER" 
          showRight={
            isDetecting ? (
              <View style={styles.detectingRow}>
                <Text style={styles.detectingText}>Detecting location...</Text>
                <MaterialCommunityIcons name="loading" size={12} color="#8B5CF6" />
              </View>
            ) : weather === 'Auto Detect' && detectedTemp ? (
              <View style={styles.detectingRow}>
                <Text style={styles.detectingText}>{detectedTemp} {detectedCondition}</Text>
                <MaterialCommunityIcons name="check-circle" size={12} color="#10B981" />
              </View>
            ) : null
          }
        />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.weatherScroll}>
          {[
            { id: 'Auto Detect', icon: 'crosshairs-gps', label: 'Auto Detect' },
            { id: 'Hot', icon: 'weather-sunny', label: 'Hot' },
            { id: 'Warm', icon: 'weather-partly-cloudy', label: 'Warm' },
            { id: 'Cool', icon: 'weather-cloudy', label: 'Cool' },
            { id: 'Cold', icon: 'weather-snowy', label: 'Cold' },
            { id: 'Rainy', icon: 'weather-pouring', label: 'Rainy' }
          ].map((item) => (
            <WeatherCard 
              key={item.id}
              icon={item.icon}
              title={item.label}
              isSelected={weather === item.id}
              onPress={() => {
                if (item.id === 'Auto Detect') {
                  handleAutoDetect();
                } else {
                  setWeather(item.id);
                  setDetectedTemp('');
                  setDetectedCondition('');
                }
              }}
            />
          ))}
        </ScrollView>

        {/* 4. MOOD */}
        <SectionHeader title="4. MOOD (OPTIONAL)" />
        <View style={styles.moodGrid}>
          {['Confident', 'Cute', 'Elegant', 'Bold', 'Minimal'].map((item) => (
            <MoodChip 
              key={item}
              label={item}
              isSelected={mood === item}
              onPress={() => setMood(item)}
            />
          ))}
        </View>

        {/* 5. ADDITIONAL PREFERENCES */}
        <SectionHeader title="5. ADDITIONAL PREFERENCES (OPTIONAL)" />
        <View style={styles.preferenceContainer}>
          <TextInput 
            style={styles.textArea}
            placeholder="e.g. No heels, pastel colors, comfortable look..."
            placeholderTextColor="#9CA3AF"
            multiline
            numberOfLines={4}
            value={preferences}
            onChangeText={setPreferences}
          />
        </View>

        {/* ACTION BUTTON */}
        <TouchableOpacity 
          style={styles.generateButton} 
          activeOpacity={0.8} 
          onPress={() => {
            navigation.navigate('AILoading', {
              generationParams: {
                occasion,
                weather: weather === 'Auto Detect' ? `${detectedTemp} ${detectedCondition}` : weather,
                temperature: destination || locationName,
                preferences: `${mood}, ${preferences}`,
              }
            });
          }}
        >
          <LinearGradient
            colors={['#8B5CF6', '#D946EF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradientButton}
          >
            <MaterialCommunityIcons name="star-four-points" size={20} color="white" />
            <Text style={styles.buttonText}>Generate Outfit</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={{ height: 120 }} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SCREEN_PADDING,
    paddingVertical: 12,
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoWrapper: {
    marginRight: 8,
  },
  logoImage: {
    width: 36,
    height: 36,
  },
  brandName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1F2937',
    letterSpacing: -0.5,
  },
  brandAi: {
    color: '#EC4899',
  },
  brandTagline: {
    fontSize: 8,
    fontWeight: '700',
    color: '#6B7280',
    letterSpacing: 1.2,
    marginTop: -2,
  },
  headerIcon: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    position: 'relative',
  },
  dot: {
    position: 'absolute',
    top: 10,
    left: 20,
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
  heroSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 8,
  },
  heroContent: {
    flex: 1,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1F2937',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  heroImageWrapper: {
    marginLeft: 16,
    opacity: 0.8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B5CF6',
    letterSpacing: 0.5,
  },
  detectingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detectingText: {
    fontSize: 10,
    color: '#9CA3AF',
    marginRight: 6,
    fontStyle: 'italic',
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  optionCard: {
    width: (width - SCREEN_PADDING * 2 - 24) / 3,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.04, shadowRadius: 8 },
      android: { elevation: 2 },
    }),
  },
  optionCardSelected: {
    borderColor: '#8B5CF6',
    backgroundColor: '#F5F3FF',
  },
  optionIconWrapper: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  optionIconWrapperSelected: {
    backgroundColor: 'white',
  },
  optionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#374151',
  },
  optionTitleSelected: {
    color: '#8B5CF6',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 56,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  inputIcon: {
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: '#1F2937',
  },
  weatherScroll: {
    marginBottom: 24,
    marginHorizontal: -SCREEN_PADDING,
    paddingHorizontal: SCREEN_PADDING,
  },
  weatherCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    flexDirection: 'row',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.03, shadowRadius: 4 },
      android: { elevation: 1 },
    }),
  },
  weatherCardSelected: {
    borderColor: '#8B5CF6',
    backgroundColor: '#F5F3FF',
  },
  weatherIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#F3E8FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  weatherIconCircleSelected: {
    backgroundColor: '#8B5CF6',
  },
  weatherTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4B5563',
  },
  weatherTitleSelected: {
    color: '#8B5CF6',
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  moodChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  moodChipSelected: {
    backgroundColor: '#F5F3FF',
    borderColor: '#8B5CF6',
  },
  moodText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
  },
  moodTextSelected: {
    color: '#8B5CF6',
    fontWeight: '700',
  },
  preferenceContainer: {
    backgroundColor: '#F9FAFB',
    borderRadius: 20,
    padding: 16,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  textArea: {
    height: 100,
    fontSize: 14,
    color: '#1F2937',
    textAlignVertical: 'top',
  },
  generateButton: {
    marginBottom: 20,
  },
  gradientButton: {
    height: 60,
    borderRadius: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: { shadowColor: '#8B5CF6', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 12 },
      android: { elevation: 8 },
    }),
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '800',
    color: 'white',
    marginLeft: 10,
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
});
