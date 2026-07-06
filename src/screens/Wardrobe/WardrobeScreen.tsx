import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
  Dimensions,
  Platform,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { Image } from 'expo-image';
import ScreenContainer from '../../components/ScreenContainer';
import AppHeader from '../../components/AppHeader';
import Skeleton from '../../components/Skeleton';
import EmptyState from '../../components/EmptyState';
import wardrobeService, { ClothingItem } from '../../services/wardrobeService';

const { width } = Dimensions.get('window');
const SCREEN_PADDING = 20;
const CARD_RADIUS = 24;
const COLUMN_SPACING = 16;

const CATEGORIES = ['All', 'Tops', 'Bottoms', 'Dresses', 'Shoes', 'Accessories'];

interface StatProps {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  value: string;
  label: string;
  color: string;
}

const StatsCard = ({ icon, value, label, color }: StatProps) => (
  <View style={styles.statsCard}>
    <View style={[styles.statsIconWrapper, { backgroundColor: `${color}10` }]}>
      <MaterialCommunityIcons name={icon} size={24} color={color} />
    </View>
    <Text style={styles.statsValue}>{value}</Text>
    <Text style={styles.statsLabel}>{label}</Text>
  </View>
);

const CategoryChip = ({ label, isActive, onPress }: { label: string; isActive: boolean; onPress: () => void }) => (
  <TouchableOpacity onPress={onPress}>
    {isActive ? (
      <LinearGradient colors={['#8B5CF6', '#D946EF']} style={styles.chipActive}>
        <Text style={styles.chipTextActive}>{label}</Text>
      </LinearGradient>
    ) : (
      <View style={styles.chipInactive}>
        <Text style={styles.chipTextInactive}>{label}</Text>
      </View>
    )}
  </TouchableOpacity>
);

const ClothingCard = ({ item }: { item: ClothingItem }) => {
  const navigation = useNavigation<any>();
  
  return (
    <View style={styles.clothingCard}>
      <View style={styles.imageContainer}>
        <Image 
          source={{ uri: item.image }} 
          style={styles.productImage}
          contentFit="cover"
          cachePolicy="memory-disk"
          transition={200}
        />
        <TouchableOpacity style={styles.favoriteBtn}>
          <MaterialCommunityIcons 
            name={item.isFavorite ? "heart" : "heart-outline"} 
            size={18} 
            color={item.isFavorite ? "#EC4899" : "#9CA3AF"} 
          />
        </TouchableOpacity>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.itemCategory}>{item.category}</Text>
      </View>
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.actionBtn} onPress={() => navigation.navigate('ClothingDetails', { clothingId: item._id, clothingItem: item })}>
          <MaterialCommunityIcons name="eye-outline" size={18} color="#8B5CF6" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}><MaterialCommunityIcons name="pencil-outline" size={18} color="#8B5CF6" /></TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}><MaterialCommunityIcons name="trash-can-outline" size={18} color="#EC4899" /></TouchableOpacity>
      </View>
    </View>
  );
};

export default function MyWardrobeScreen({ navigation }: any) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [wardrobeItems, setWardrobeItems] = useState<ClothingItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState('');

  const fetchWardrobe = async () => {
    try {
      setError('');
      const data = await wardrobeService.getWardrobe();
      setWardrobeItems(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load wardrobe.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      fetchWardrobe();
    }, [])
  );

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchWardrobe();
  };

  const filteredItems = wardrobeItems.filter(item => 
    selectedCategory === 'All' ? true : item.category === selectedCategory
  );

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
        stickyHeaderIndices={[3]}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} tintColor="#8B5CF6" />
        }
      >
        {/* Hero Banner */}
        <LinearGradient
          colors={['#F3E8FF', '#FCE7F3']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroBanner}
        >
          <View style={styles.heroText}>
            <Text style={styles.heroTitle}>My Wardrobe</Text>
            <Text style={styles.heroSubtitle}>Manage and organize your clothing collection</Text>
          </View>
          <View style={styles.heroImageWrapper}>
            <Image
              source={require('../../../assets/images/logo.png')}
              style={styles.heroLogo}
              resizeMode="contain"
            />
          </View>
        </LinearGradient>

        {/* Stats Section */}
        <View style={styles.statsRow}>
          <StatsCard icon="tshirt-crew-outline" value={wardrobeItems.length.toString()} label="Total Items" color="#8B5CF6" />
          <StatsCard icon="view-grid-outline" value={new Set(wardrobeItems.map(i => i.category)).size.toString()} label="Categories" color="#3B82F6" />
          <StatsCard icon="heart-outline" value={wardrobeItems.filter(i => (i as any).isFavorite).length.toString()} label="Favorites" color="#EC4899" />
        </View>

        {/* Search & Filter */}
        <View style={styles.searchSection}>
          <View style={styles.searchBar}>
            <MaterialCommunityIcons name="magnify" size={20} color="#9CA3AF" />
            <TextInput 
              placeholder="Search by name, color, or brand..." 
              style={styles.searchInput}
              placeholderTextColor="#9CA3AF"
            />
          </View>
          <View style={styles.filterGroup}>
            <TouchableOpacity style={styles.iconActionBtn}>
              <MaterialCommunityIcons name="filter-variant" size={20} color="#8B5CF6" />
              <Text style={styles.iconActionText}>Filters</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconActionBtn}>
              <MaterialCommunityIcons name="sort-variant" size={20} color="#8B5CF6" />
              <Text style={styles.iconActionText}>Sort</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Category Chips - Sticky via stickyHeaderIndices */}
        <View style={styles.stickyCategoryContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsScroll}>
            {CATEGORIES.map((cat) => (
              <CategoryChip 
                key={cat} 
                label={cat} 
                isActive={selectedCategory === cat} 
                onPress={() => setSelectedCategory(cat)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Wardrobe Grid */}
        <View style={styles.gridContainer}>
          {isLoading && !isRefreshing ? (
            <ActivityIndicator size="large" color="#8B5CF6" style={{ marginTop: 40 }} />
          ) : error ? (
            <Text style={{ textAlign: 'center', color: '#EC4899', marginTop: 40 }}>{error}</Text>
          ) : filteredItems.length === 0 ? (
            <Text style={{ textAlign: 'center', color: '#9CA3AF', marginTop: 40 }}>
              {selectedCategory === 'All' ? "Your wardrobe is empty. Add some clothes!" : `No clothes found in ${selectedCategory}.`}
            </Text>
          ) : (
            <FlatList
              data={filteredItems}
              renderItem={({ item }) => <ClothingCard item={item} />}
              keyExtractor={(item) => item._id}
              numColumns={2}
              scrollEnabled={false}
              columnWrapperStyle={styles.columnWrapper}
            />
          )}
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fabContainer} activeOpacity={0.8} onPress={() => navigation.navigate('AddClothing')}>
        <LinearGradient colors={['#8B5CF6', '#D946EF']} style={styles.fab}>
          <MaterialCommunityIcons name="plus" size={32} color="white" />
        </LinearGradient>
        <Text style={styles.fabLabel}>Add Item</Text>
      </TouchableOpacity>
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
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoImage: {
    width: 38,
    height: 38,
    marginRight: 8,
  },
  brandTextContainer: {
    justifyContent: 'center',
  },
  brandName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1F2937',
  },
  brandTagline: {
    fontSize: 9,
    fontWeight: '700',
    color: '#6B7280',
    letterSpacing: 1.5,
    marginTop: 1,
  },
  brandAi: {
    color: '#EC4899',
  },
  headerBtn: {
    padding: 8,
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
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E5E7EB',
  },
  heroBanner: {
    marginHorizontal: SCREEN_PADDING,
    borderRadius: CARD_RADIUS,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  heroText: {
    flex: 1,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1F2937',
    marginBottom: 4,
  },
  heroSubtitle: {
    fontSize: 13,
    color: '#4B5563',
    lineHeight: 18,
  },
  heroImageWrapper: {
    opacity: 0.8,
  },
  heroLogo: {
    width: 90,
    height: 90,
    opacity: 0.95,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SCREEN_PADDING,
    marginBottom: 24,
  },
  statsCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    width: (width - SCREEN_PADDING * 2 - 24) / 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  statsIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statsValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1F2937',
  },
  statsLabel: {
    fontSize: 10,
    color: '#6B7280',
    fontWeight: '600',
  },
  searchSection: {
    paddingHorizontal: SCREEN_PADDING,
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 50,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#1F2937',
  },
  filterGroup: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  iconActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3E8FF',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginLeft: 12,
  },
  iconActionText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B5CF6',
    marginLeft: 6,
  },
  stickyCategoryContainer: {
    backgroundColor: 'white',
    paddingBottom: 10,
  },
  chipsScroll: {
    paddingHorizontal: SCREEN_PADDING,
    paddingVertical: 8,
  },
  chipActive: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 100,
    marginRight: 10,
  },
  chipInactive: {
    paddingHorizontal: 20,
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
    fontSize: 13,
  },
  chipTextInactive: {
    color: '#6B7280',
    fontWeight: '600',
    fontSize: 13,
  },
  gridContainer: {
    paddingHorizontal: SCREEN_PADDING - COLUMN_SPACING / 2,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    paddingHorizontal: COLUMN_SPACING / 2,
  },
  clothingCard: {
    width: (width - SCREEN_PADDING * 2 - COLUMN_SPACING) / 2,
    backgroundColor: 'white',
    borderRadius: 20,
    marginBottom: COLUMN_SPACING,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
    height: 160,
    backgroundColor: '#F9FAFB',
  },
  productImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  favoriteBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    padding: 12,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
  },
  itemCategory: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  actionBtn: {
    padding: 4,
  },
  fabContainer: {
    position: 'absolute',
    right: SCREEN_PADDING,
    bottom: 110,
    alignItems: 'center',
  },
  fab: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  fabLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#8B5CF6',
    marginTop: 6,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 90,
    backgroundColor: 'white',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 20,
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
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  navText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#9CA3AF',
    marginTop: 4,
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#8B5CF6',
    marginTop: 4,
  },
});
