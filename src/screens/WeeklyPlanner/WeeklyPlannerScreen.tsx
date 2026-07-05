import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Platform,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import ScreenContainer from '../../components/ScreenContainer';
import AppHeader from '../../components/AppHeader';

const { width } = Dimensions.get('window');
const SCREEN_PADDING = 20;
const CARD_RADIUS = 24;

// --- Dummy Data ---

const WEEK_PLAN_DATA = [
  { id: '1', day: 'Monday', date: '5 May', status: 'empty' },
  { 
    id: '2', 
    day: 'Tuesday', 
    date: '6 May', 
    status: 'filled',
    occasion: 'Casual',
    weather: '26°C Cloudy',
    description: 'Lavender Shirt, Beige Trousers, White Sneakers, Beige Handbag',
    images: [
      'https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=200',
    ],
    isSaved: true
  },
  { id: '3', day: 'Wednesday', date: '7 May', status: 'empty' },
  { 
    id: '4', 
    day: 'Thursday', 
    date: '8 May', 
    status: 'filled',
    occasion: 'Party',
    weather: '28°C Sunny',
    description: 'Black Top, Brown Trousers, White Sneakers, Gold Earrings',
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1630019051930-475820eb2e16?auto=format&fit=crop&q=80&w=200',
    ],
    isSaved: true
  },
  { 
    id: '5', 
    day: 'Friday', 
    date: '9 May', 
    status: 'filled',
    occasion: 'College',
    weather: '22°C Cloudy',
    description: 'White Shirt, Blue Jeans, White Sneakers, Brown Bag',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=200',
    ],
    isSaved: true
  },
  { id: '6', day: 'Saturday', date: '10 May', status: 'empty' },
  { id: '7', day: 'Sunday', date: '11 May', status: 'empty' },
];

// --- Reusable Components ---

const StatsCard = ({ value, label, color }: { value: string; label: string; color: string }) => (
  <View style={styles.statsCard}>
    <Text style={[styles.statsValue, { color }]}>{value}</Text>
    <Text style={styles.statsLabel}>{label}</Text>
  </View>
);

const EmptyDayCard = () => (
  <TouchableOpacity style={styles.emptyCard} activeOpacity={0.7}>
    <View style={styles.emptyCardBorder}>
      <View style={styles.plusIconCircle}>
        <MaterialCommunityIcons name="plus" size={24} color="#8B5CF6" />
      </View>
      <Text style={styles.emptyCardText}>Add Outfit</Text>
    </View>
  </TouchableOpacity>
);

const FilledDayCard = ({ item }: { item: any }) => (
  <TouchableOpacity style={styles.filledCard} activeOpacity={0.9}>
    <View style={styles.filledContentRow}>
      {/* Outfit Image Grid */}
      <View style={styles.filledImageGrid}>
        {item.images.slice(0, 4).map((img: string, idx: number) => (
          <Image key={idx} source={{ uri: img }} style={styles.outfitThumb} />
        ))}
      </View>

      {/* Info Section */}
      <View style={styles.filledInfo}>
        <View style={styles.badgeRow}>
          <View style={styles.occasionBadge}>
            <Text style={styles.occasionText}>{item.occasion}</Text>
          </View>
          <View style={styles.weatherBadge}>
            <MaterialCommunityIcons name="weather-partly-cloudy" size={14} color="#8B5CF6" />
            <Text style={styles.weatherText}>{item.weather}</Text>
          </View>
        </View>

        <Text style={styles.outfitDescription} numberOfLines={2}>
          {item.description}
        </Text>

        <View style={styles.savedBadge}>
          <MaterialCommunityIcons name="heart" size={12} color="#EC4899" />
          <Text style={styles.savedText}>Saved Look</Text>
        </View>
      </View>

      <MaterialCommunityIcons name="chevron-right" size={24} color="#9CA3AF" />
    </View>
  </TouchableOpacity>
);

export default function WeeklyPlannerScreen({ navigation }: any) {
  return (
    <ScreenContainer style={styles.container}>
      <AppHeader
        showBack={true}
        showLogo={true}
        showMore={true}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Title Section */}
        <View style={styles.titleSection}>
          <View style={styles.titleTextContainer}>
            <Text style={styles.pageTitle}>Weekly Planner</Text>
            <Text style={styles.pageSubtitle}>
              Plan your outfits ahead — assign a saved look to each day
            </Text>
          </View>
          <View style={styles.titleActions}>
            <TouchableOpacity activeOpacity={0.8}>
              <LinearGradient
                colors={['#8B5CF6', '#D946EF']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.autoFillBtn}
              >
                <Text style={styles.autoFillText}>Auto Fill Week</Text>
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity style={styles.clearAllBtn}>
              <Text style={styles.clearAllText}>Clear All</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Week Navigator */}
        <View style={styles.weekNavigator}>
          <TouchableOpacity style={styles.navArrow}>
            <MaterialCommunityIcons name="chevron-left" size={24} color="#8B5CF6" />
          </TouchableOpacity>
          <View style={styles.dateContainer}>
            <Text style={styles.dateRangeText}>5 – 11 May, 2025</Text>
            <MaterialCommunityIcons name="calendar-range" size={18} color="#8B5CF6" style={{ marginLeft: 8 }} />
          </View>
          <TouchableOpacity style={styles.navArrow}>
            <MaterialCommunityIcons name="chevron-right" size={24} color="#8B5CF6" />
          </TouchableOpacity>
        </View>

        {/* Statistics Cards */}
        <View style={styles.statsRow}>
          <StatsCard value="2" label="Days Planned" color="#8B5CF6" />
          <StatsCard value="5" label="Days Remaining" color="#EC4899" />
          <StatsCard value="0" label="Not Assigned" color="#FBBF24" />
        </View>

        {/* Weekly Planner List */}
        <View style={styles.plannerList}>
          {WEEK_PLAN_DATA.map((item) => (
            <View key={item.id} style={styles.dayEntry}>
              <View style={styles.dayLabelContainer}>
                <Text style={styles.dayName}>{item.day}</Text>
                <Text style={styles.dayDate}>{item.date}</Text>
              </View>
              {item.status === 'filled' ? <FilledDayCard item={item} /> : <EmptyDayCard />}
            </View>
          ))}
        </View>

        {/* Generate Outfit CTA */}
        <TouchableOpacity activeOpacity={0.9} style={styles.generateCta} onPress={() => navigation.navigate('MainTabs', { screen: 'GenerateTab' })}>
          <LinearGradient
            colors={['#8B5CF6', '#D946EF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.generateGradient}
          >
            <View style={styles.generateIconContainer}>
              <MaterialCommunityIcons name="star-four-points" size={24} color="white" />
            </View>
            <View style={styles.generateTextContainer}>
              <Text style={styles.generateTitle}>Generate New Outfit</Text>
              <Text style={styles.generateSubtitle}>For any day</Text>
            </View>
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
    backgroundColor: '#FAFAFF',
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoImage: {
    width: 34,
    height: 34,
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
  headerBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: 10,
  },
  titleSection: {
    marginBottom: 24,
  },
  titleTextContainer: {
    marginBottom: 16,
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1F2937',
  },
  pageSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginTop: 4,
  },
  titleActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  autoFillBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
  },
  autoFillText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 12,
  },
  clearAllBtn: {
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  clearAllText: {
    color: '#374151',
    fontWeight: '700',
    fontSize: 12,
  },
  weekNavigator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F5F3FF',
    padding: 12,
    borderRadius: 16,
    marginBottom: 24,
  },
  navArrow: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateRangeText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#6D28D9',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  statsCard: {
    width: (width - SCREEN_PADDING * 2 - 12) / 3,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  statsValue: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 4,
  },
  statsLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: '#9CA3AF',
    textAlign: 'center',
  },
  plannerList: {
    gap: 24,
    marginBottom: 32,
  },
  dayEntry: {
    gap: 12,
  },
  dayLabelContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  dayName: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1F2937',
  },
  dayDate: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9CA3AF',
  },
  emptyCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    height: 100,
  },
  emptyCardBorder: {
    flex: 1,
    margin: 1,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: '#E9D5FF',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
  },
  plusIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F3FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyCardText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#8B5CF6',
  },
  filledCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 3,
  },
  filledContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filledImageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    width: 84,
  },
  outfitThumb: {
    width: 40,
    height: 56,
    borderRadius: 6,
    backgroundColor: '#F3F4F6',
  },
  filledInfo: {
    flex: 1,
    marginLeft: 16,
    paddingRight: 8,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  occasionBadge: {
    backgroundColor: '#F5F3FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  occasionText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#8B5CF6',
  },
  weatherBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  weatherText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#6B7280',
  },
  outfitDescription: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
    lineHeight: 16,
    marginBottom: 8,
  },
  savedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  savedText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#EC4899',
  },
  generateCta: {
    borderRadius: CARD_RADIUS,
    overflow: 'hidden',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 8,
  },
  generateGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 24,
  },
  generateIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  generateTextContainer: {
    flex: 1,
  },
  generateTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: 'white',
  },
  generateSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 2,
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
