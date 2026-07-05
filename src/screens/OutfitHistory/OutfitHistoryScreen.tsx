import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  FlatList,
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

const HISTORY_DATA = [
  {
    id: '1',
    date: 'TODAY • 5 MAY 2025',
    occasion: 'Casual',
    weather: '26°C Cloudy',
    description: 'Lavender Shirt, Beige Trousers, White Sneakers',
    images: [
      'https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=200',
    ],
    isSaved: true,
  },
  {
    id: '2',
    date: 'YESTERDAY • 4 MAY 2025',
    occasion: 'Party',
    weather: '28°C Sunny',
    description: 'Black Top, Brown Trousers, Gold Earrings',
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1630019051930-475820eb2e16?auto=format&fit=crop&q=80&w=200',
    ],
    isSaved: false,
  },
  {
    id: '3',
    date: '3 MAY 2025',
    occasion: 'College',
    weather: '22°C Cloudy',
    description: 'Denim Jacket, White Shirt, Blue Jeans',
    images: [
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=200',
    ],
    isSaved: false,
  },
];

// --- Reusable Components ---

const StatsCard = ({ icon, value, label, color }: any) => (
  <View style={styles.statsCard}>
    <View style={[styles.statsIconBg, { backgroundColor: `${color}10` }]}>
      <MaterialCommunityIcons name={icon} size={22} color={color} />
    </View>
    <View style={styles.statsContent}>
      <Text style={styles.statsValue}>{value}</Text>
      <Text style={styles.statsLabel}>{label}</Text>
    </View>
  </View>
);

const HistoryCard = ({ item }: { item: any }) => (
  <View style={styles.historyCardContainer}>
    <Text style={styles.historyDate}>{item.date}</Text>
    <View style={styles.historyCard}>
      <View style={styles.historyLayout}>
        {/* Images Grid */}
        <View style={styles.imageGrid}>
          {item.images.map((img: string, idx: number) => (
            <Image key={idx} source={{ uri: img }} style={styles.outfitThumb} />
          ))}
        </View>

        {/* Content Section */}
        <View style={styles.historyInfo}>
          <View style={styles.badgeRow}>
            <View style={styles.occasionBadge}>
              <Text style={styles.occasionText}>{item.occasion}</Text>
            </View>
            <View style={styles.weatherBadge}>
              <MaterialCommunityIcons name="weather-partly-cloudy" size={14} color="#8B5CF6" />
              <Text style={styles.weatherText}>{item.weather}</Text>
            </View>
            <TouchableOpacity style={styles.moreBtn}>
               <MaterialCommunityIcons name="dots-horizontal" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          <Text style={styles.outfitDesc} numberOfLines={2}>
            {item.description}
          </Text>

          <View style={styles.historyActions}>
            <TouchableOpacity style={styles.actionBtnOutline}>
              <MaterialCommunityIcons name="eye-outline" size={16} color="#8B5CF6" />
              <Text style={styles.actionBtnText}>View</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtnOutline}>
              <MaterialCommunityIcons 
                name={item.isSaved ? "heart" : "heart-outline"} 
                size={16} 
                color={item.isSaved ? "#EC4899" : "#8B5CF6"} 
              />
              <Text style={[styles.actionBtnText, item.isSaved && { color: '#EC4899' }]}>
                {item.isSaved ? 'Saved' : 'Save'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  </View>
);

export default function OutfitHistoryScreen({ navigation }: any) {
  const [activeFilter, setActiveFilter] = useState('All');

  return (
    <ScreenContainer style={styles.container}>
      <AppHeader
        showBack={true}
        showLogo={true}
        showNotification={true}
        hasNotificationDot={true}
        onBackPress={() => navigation.goBack()}
      />

      <FlatList
        data={HISTORY_DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <HistoryCard item={item} />}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            {/* Title Section */}
            <View style={styles.titleSection}>
              <Text style={styles.pageTitle}>Outfit History</Text>
              <Text style={styles.pageSubtitle}>View your past outfits and style journey</Text>
            </View>

            {/* Statistics */}
            <View style={styles.statsGrid}>
              <StatsCard icon="calendar-check-outline" value="21" label="Total Outfits" color="#8B5CF6" />
              <StatsCard icon="heart-outline" value="5" label="Favourites" color="#EC4899" />
              <StatsCard icon="bookmark-outline" value="8" label="Saved" color="#8B5CF6" />
              <StatsCard icon="clock-outline" value="3" label="This Week" color="#3B82F6" />
            </View>

            {/* Search Section */}
            <View style={styles.searchContainer}>
              <View style={styles.searchBar}>
                <MaterialCommunityIcons name="magnify" size={20} color="#9CA3AF" />
                <TextInput 
                  placeholder="Search by occasion, weather or items..." 
                  style={styles.searchInput}
                  placeholderTextColor="#9CA3AF"
                />
              </View>
              <TouchableOpacity style={styles.filterBtn}>
                <MaterialCommunityIcons name="filter-variant" size={20} color="#8B5CF6" />
                <Text style={styles.filterBtnText}>Filters</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.sortBtn}>
                <Text style={styles.sortBtnText}>Newest</Text>
                <MaterialCommunityIcons name="chevron-down" size={18} color="#8B5CF6" />
              </TouchableOpacity>
            </View>

            {/* Filter Chips */}
            <View style={styles.chipsRow}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll}>
                {['All', 'Casual', 'Party', 'Formal', 'College'].map((chip) => (
                  <TouchableOpacity 
                    key={chip}
                    onPress={() => setActiveFilter(chip)}
                  >
                    {activeFilter === chip ? (
                      <LinearGradient 
                        colors={['#8B5CF6', '#D946EF']} 
                        start={{ x: 0, y: 0 }} 
                        end={{ x: 1, y: 0 }}
                        style={styles.chipActive}
                      >
                        <Text style={styles.chipTextActive}>{chip}</Text>
                      </LinearGradient>
                    ) : (
                      <View style={styles.chipInactive}>
                        <Text style={styles.chipTextInactive}>{chip}</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                ))}
              </ScrollView>
              <TouchableOpacity>
                <Text style={styles.clearAllText}>Clear All</Text>
              </TouchableOpacity>
            </View>
          </>
        }
        ListFooterComponent={<View style={{ height: 120 }} />}
      />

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
  headerBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  dot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
    borderWidth: 1.5,
    borderColor: 'white',
  },
  scrollContent: {
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: 10,
  },
  titleSection: {
    marginBottom: 20,
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1F2937',
  },
  pageSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statsCard: {
    width: (width - SCREEN_PADDING * 2 - 12) / 4,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.03, shadowRadius: 8 },
      android: { elevation: 1 },
    }),
  },
  statsIconBg: {
    width: 32,
    height: 32,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statsContent: {
    alignItems: 'center',
  },
  statsValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1F2937',
  },
  statsLabel: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 2,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 50,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 13,
    color: '#1F2937',
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 12,
    height: 50,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  filterBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B5CF6',
    marginLeft: 6,
  },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 12,
    height: 50,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  sortBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B5CF6',
    marginRight: 4,
  },
  chipsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  chipsScroll: {
    flex: 1,
  },
  chipActive: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 100,
    marginRight: 10,
  },
  chipInactive: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 100,
    backgroundColor: 'white',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  chipTextActive: {
    color: 'white',
    fontWeight: '700',
    fontSize: 12,
  },
  chipTextInactive: {
    color: '#6B7280',
    fontWeight: '600',
    fontSize: 12,
  },
  clearAllText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B5CF6',
    marginLeft: 10,
  },
  historyCardContainer: {
    marginBottom: 24,
  },
  historyDate: {
    fontSize: 11,
    fontWeight: '800',
    color: '#8B5CF6',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  historyCard: {
    backgroundColor: 'white',
    borderRadius: CARD_RADIUS,
    padding: 16,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.04, shadowRadius: 12 },
      android: { elevation: 3 },
    }),
  },
  historyLayout: {
    flexDirection: 'row',
  },
  imageGrid: {
    flexDirection: 'row',
    gap: 6,
    width: 100,
    flexWrap: 'wrap',
  },
  outfitThumb: {
    width: 45,
    height: 70,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
  },
  historyInfo: {
    flex: 1,
    marginLeft: 16,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  occasionBadge: {
    backgroundColor: '#F5F3FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 8,
  },
  occasionText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#8B5CF6',
  },
  weatherBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  weatherText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#6B7280',
    marginLeft: 4,
  },
  moreBtn: {
    padding: 2,
  },
  outfitDesc: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4B5563',
    lineHeight: 18,
    marginBottom: 16,
  },
  historyActions: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtnOutline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E9D5FF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    flex: 1,
  },
  actionBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#8B5CF6',
    marginLeft: 6,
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
  centralBtn: {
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
