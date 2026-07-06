import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TextInput,
  FlatList,
  Dimensions,
  Platform,
  ActivityIndicator,
  RefreshControl,
  Modal,
  TouchableOpacity,
  Alert
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import Toast from 'react-native-toast-message';
import ScreenContainer from '../../components/ScreenContainer';
import AppHeader from '../../components/AppHeader';
import Skeleton from '../../components/Skeleton';
import EmptyState from '../../components/EmptyState';
import { useAuth } from '../../context/AuthContext';
import outfitService from '../../services/outfitService';
import plannerService from '../../services/plannerService';
import { Share } from 'react-native';

const { width } = Dimensions.get('window');
const SCREEN_PADDING = 20;
const CARD_RADIUS = 24;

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

const HistoryCard = ({ item, onView, onWearAgain, onFavorite, onDelete, onRename, onPlanner, onShare }: any) => {
  const images = [];
  if (item.top?.image) images.push(item.top.image);
  if (item.bottom?.image) images.push(item.bottom.image);
  if (item.shoes?.image || item.footwear?.image) images.push(item.shoes?.image || item.footwear?.image);
  if (item.accessory?.image) images.push(item.accessory.image);
  if (item.outerwear?.image) images.push(item.outerwear.image);
  
  const displayImages = images.slice(0, 3);
  const description = [item.top?.name, item.bottom?.name].filter(Boolean).join(', ') + '...';

  return (
    <View style={styles.historyCardContainer}>
      <Text style={styles.historyDate}>{new Date(item.createdAt).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' }).toUpperCase()}</Text>
      <View style={styles.historyCard}>
        <View style={styles.historyLayout}>
          <TouchableOpacity style={styles.imageGrid} onPress={onView} activeOpacity={0.8}>
            {displayImages.map((img: string, idx: number) => (
              <Image 
                key={idx} 
                source={{ uri: img || 'https://via.placeholder.com/200' }} 
                style={styles.outfitThumb} 
                contentFit="cover"
                cachePolicy="memory-disk"
                transition={200}
              />
            ))}
          </TouchableOpacity>
          <View style={styles.historyInfo}>
            <View style={[styles.badgeRow, { justifyContent: 'space-between' }]}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <TouchableOpacity onPress={onRename} style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#1F2937', marginRight: 4 }} numberOfLines={1}>{item.name || 'Generated Outfit'}</Text>
                  <MaterialCommunityIcons name="pencil-outline" size={14} color="#8B5CF6" />
                </TouchableOpacity>
              </View>
              <TouchableOpacity style={styles.moreBtn} onPress={onDelete}>
                 <MaterialCommunityIcons name="trash-can-outline" size={20} color="#EF4444" />
              </TouchableOpacity>
            </View>
            <View style={[styles.badgeRow, { marginBottom: 6 }]}>
              <View style={styles.occasionBadge}>
                <Text style={styles.occasionText}>{item.occasion || 'Generated'}</Text>
              </View>
              <View style={styles.weatherBadge}>
                <MaterialCommunityIcons name="weather-partly-cloudy" size={14} color="#8B5CF6" />
                <Text style={styles.weatherText}>{item.weather || 'Any'}</Text>
              </View>
            </View>
            
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
              <TouchableOpacity style={[styles.actionBtnOutline, { paddingHorizontal: 10, paddingVertical: 6 }]} onPress={onWearAgain}>
                <MaterialCommunityIcons name="hanger" size={14} color="#8B5CF6" />
                <Text style={[styles.actionBtnText, { fontSize: 10 }]}>Wear Again</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionBtnOutline, { paddingHorizontal: 10, paddingVertical: 6 }]} onPress={onPlanner}>
                <MaterialCommunityIcons name="calendar-plus" size={14} color="#8B5CF6" />
                <Text style={[styles.actionBtnText, { fontSize: 10 }]}>Planner</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionBtnOutline, { paddingHorizontal: 10, paddingVertical: 6 }]} onPress={onFavorite}>
                <MaterialCommunityIcons 
                  name={item.favorite ? "heart" : "heart-outline"} 
                  size={14} 
                  color={item.favorite ? "#EC4899" : "#8B5CF6"} 
                />
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionBtnOutline, { paddingHorizontal: 10, paddingVertical: 6 }]} onPress={onShare}>
                <MaterialCommunityIcons name="share-variant" size={14} color="#8B5CF6" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default function OutfitHistoryScreen({ navigation }: any) {
  const { outfits, isDataLoading, refreshOutfits } = useAuth();
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Modals state
  const [renameModalVisible, setRenameModalVisible] = useState(false);
  const [outfitToRename, setOutfitToRename] = useState<any>(null);
  const [newName, setNewName] = useState('');

  const [plannerModalVisible, setPlannerModalVisible] = useState(false);
  const [outfitToPlan, setOutfitToPlan] = useState<any>(null);

  const fetchOutfits = async () => {
    try {
      await refreshOutfits();
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setIsRefreshing(false);
    }
  };

  const onRefresh = useCallback(() => {
    setIsRefreshing(true);
    fetchOutfits();
  }, []);

  const handleToggleFavorite = async (id: string) => {
    try {
      await outfitService.toggleFavoriteOutfit(id);
      Toast.show({ type: 'success', text1: 'Added to Favorites!' });
    } catch (error) {
      Toast.show({ type: 'error', text1: 'Error toggling favorite' });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await outfitService.deleteOutfit(id);
      await refreshOutfits();
      Toast.show({ type: 'success', text1: 'Outfit Deleted' });
    } catch (error: any) {
      Toast.show({ type: 'error', text1: error.message });
    }
  };

  const handleView = (item: any) => {
    // Transform backend Outfit shape to generation params shape for preview
    const outfitData = {
      outfit: {
        top: item.top ? { clothingItem: item.top } : null,
        bottom: item.bottom ? { clothingItem: item.bottom } : null,
        shoes: item.shoes || item.footwear ? { clothingItem: item.shoes || item.footwear } : null,
        accessories: item.accessory ? { clothingItem: item.accessory } : null,
        outerwear: item.outerwear ? { clothingItem: item.outerwear } : null,
      },
      analysis: {
        overallScore: item.overallScore || 90,
        summary: item.explanations?.length > 0 ? item.explanations[0] : 'Saved Outfit',
        breakdown: { Weather: 90, Color: 90, Occasion: 90, Style: 90, Comfort: 90 },
      }
    };
    navigation.navigate('OutfitPreview', {
      outfitData,
      generationParams: { occasion: item.occasion, weather: item.weather },
      isSavedView: true
    });
  };

  const handleWearAgain = (item: any) => {
    const outfitData = {
      outfit: {
        top: item.top ? { clothingItem: item.top } : null,
        bottom: item.bottom ? { clothingItem: item.bottom } : null,
        shoes: item.shoes || item.footwear ? { clothingItem: item.shoes || item.footwear } : null,
        accessories: item.accessory ? { clothingItem: item.accessory } : null,
        outerwear: item.outerwear ? { clothingItem: item.outerwear } : null,
      },
      analysis: {
        overallScore: item.overallScore || 90,
        summary: item.explanations?.length > 0 ? item.explanations[0] : 'Saved Outfit',
        breakdown: { Weather: 90, Color: 90, Occasion: 90, Style: 90, Comfort: 90 },
      }
    };
    navigation.navigate('OutfitPreview', {
      outfitData,
      generationParams: { occasion: item.occasion, weather: item.weather },
      isSavedView: false
    });
  };

  const openRenameModal = (item: any) => {
    setOutfitToRename(item);
    setNewName(item.name || 'Generated Outfit');
    setRenameModalVisible(true);
  };

  const handleRename = async () => {
    if (!outfitToRename) return;
    try {
      await outfitService.updateOutfit(outfitToRename._id, { name: newName });
      await refreshOutfits();
      Toast.show({ type: 'success', text1: 'Outfit Renamed' });
    } catch (error: any) {
      Toast.show({ type: 'error', text1: error.message });
    } finally {
      setRenameModalVisible(false);
      setOutfitToRename(null);
    }
  };

  const openPlannerModal = (item: any) => {
    setOutfitToPlan(item);
    setPlannerModalVisible(true);
  };

  const { planner, refreshPlanner } = useAuth();
  const handleAddToPlanner = async (dateStr: string) => {
    if (!outfitToPlan) return;
    try {
      await plannerService.updateDay(dateStr, { outfit: outfitToPlan });
      await refreshPlanner();
      Toast.show({ type: 'success', text1: 'Added to Planner' });
    } catch (error: any) {
      Toast.show({ type: 'error', text1: error.message });
    } finally {
      setPlannerModalVisible(false);
      setOutfitToPlan(null);
    }
  };

  const handleShare = async (item: any) => {
    try {
      await Share.share({
        message: `Check out my outfit on AuraFit!\nOccasion: ${item.occasion || 'Everyday'}\nTop: ${item.top?.name || 'None'}\nBottom: ${item.bottom?.name || 'None'}`,
      });
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  // Filter & Search Logic
  let filtered = outfits;
  if (activeFilter === 'Favorites') {
    filtered = filtered.filter(o => o.favorite);
  } else if (activeFilter !== 'All') {
    filtered = filtered.filter(o => o.occasion?.toLowerCase() === activeFilter.toLowerCase());
  }
  
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(o => 
      o.occasion?.toLowerCase().includes(q) || 
      o.name?.toLowerCase().includes(q) || 
      o.top?.name?.toLowerCase().includes(q) ||
      o.bottom?.name?.toLowerCase().includes(q)
    );
  }

  // Statistics
  const totalOutfits = outfits.length;
  
  const occasions = outfits.map(o => o.occasion).filter(Boolean);
  const favoriteOccasion = occasions.length ? [...occasions].sort((a,b) =>
      occasions.filter(v => v===a).length - occasions.filter(v => v===b).length
  ).pop() : 'N/A';

  const colors = outfits.map(o => o.top?.color || o.bottom?.color).filter(Boolean);
  const favColor = colors.length ? [...colors].sort((a,b) =>
      colors.filter(v => v===a).length - colors.filter(v => v===b).length
  ).pop() : 'N/A';

  const categories = outfits.map(o => o.top ? 'Tops' : 'Bottoms');
  const mostUsedCategory = categories.length ? [...categories].sort((a,b) =>
      categories.filter(v => v===a).length - categories.filter(v => v===b).length
  ).pop() : 'N/A';

  if (isDataLoading && !isRefreshing) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#8B5CF6" />
      </View>
    );
  }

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
        data={filtered}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <HistoryCard 
            item={item} 
            onView={() => handleView(item)}
            onWearAgain={() => handleWearAgain(item)}
            onFavorite={() => handleToggleFavorite(item._id)}
            onDelete={() => handleDelete(item._id)}
            onRename={() => openRenameModal(item)}
            onPlanner={() => openPlannerModal(item)}
            onShare={() => handleShare(item)}
          />
        )}
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} tintColor="#8B5CF6" />}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          isDataLoading ? (
            <View style={{ marginTop: 20 }}>
              {[1, 2, 3].map(key => (
                <View key={key} style={styles.historyCard}>
                  <Skeleton height={200} borderRadius={16} style={{ marginBottom: 16 }} />
                  <Skeleton height={20} width="60%" style={{ marginBottom: 8 }} />
                  <Skeleton height={14} width="40%" />
                </View>
              ))}
            </View>
          ) : (
            <EmptyState 
              iconName="heart-outline"
              title="No Saved Looks"
              subtitle="You haven't saved any outfits yet. Generate an outfit and tap the heart icon to save it!"
              buttonText="Generate Outfit"
              onPress={() => navigation.navigate('GenerateOutfit')}
              style={{ marginTop: 40 }}
            />
          )
        }
        ListHeaderComponent={
          <>
            {/* Title Section */}
            <View style={styles.titleSection}>
              <Text style={styles.pageTitle}>Outfit History</Text>
              <Text style={styles.pageSubtitle}>View your past outfits and style journey</Text>
            </View>
            <View style={styles.statsGrid}>
              <StatsCard icon="bookmark-outline" value={totalOutfits.toString()} label="Total Saved" color="#8B5CF6" />
              <StatsCard icon="calendar-star" value={favoriteOccasion} label="Fav Occasion" color="#EC4899" />
              <StatsCard icon="palette-outline" value={favColor} label="Fav Palette" color="#F59E0B" />
              <StatsCard icon="tshirt-crew-outline" value={mostUsedCategory} label="Most Used" color="#3B82F6" />
            </View>

            {/* Search Section */}
            <View style={styles.searchContainer}>
              <View style={styles.searchBar}>
                <MaterialCommunityIcons name="magnify" size={20} color="#9CA3AF" />
                <TextInput 
                  placeholder="Search by occasion, weather or items..." 
                  style={styles.searchInput}
                  placeholderTextColor="#9CA3AF"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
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
                {['All', 'Favorites', 'Casual', 'Party', 'Formal', 'College'].map((chip) => (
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
              <TouchableOpacity onPress={() => { setActiveFilter('All'); setSearchQuery(''); }}>
                <Text style={styles.clearAllText}>Clear All</Text>
              </TouchableOpacity>
            </View>
          </>
        }
        ListFooterComponent={<View style={{ height: 120 }} />}
      />

      <Modal visible={renameModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Rename Outfit</Text>
            <TextInput
              style={styles.modalInput}
              value={newName}
              onChangeText={setNewName}
              placeholder="e.g. Summer Casual"
              autoFocus
            />
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.modalBtnCancel} onPress={() => setRenameModalVisible(false)}>
                <Text style={styles.modalBtnCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalBtnSave} onPress={handleRename}>
                <Text style={styles.modalBtnSaveText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={plannerModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add to Planner</Text>
            <Text style={{ color: '#6B7280', marginBottom: 16 }}>Select a day to wear this outfit:</Text>
            <ScrollView style={{ maxHeight: 250 }}>
              {planner?.days?.map((d: any) => (
                <TouchableOpacity 
                  key={d.date} 
                  style={styles.plannerDayRow}
                  onPress={() => handleAddToPlanner(d.date)}
                >
                  <Text style={styles.plannerDayText}>{d.dayOfWeek}</Text>
                  <Text style={styles.plannerDateText}>{new Date(d.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <TouchableOpacity style={[styles.modalBtnCancel, { marginTop: 16, width: '100%', alignItems: 'center' }]} onPress={() => setPlannerModalVisible(false)}>
              <Text style={styles.modalBtnCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFF',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    width: '100%',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10 },
      android: { elevation: 5 },
    }),
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1F2937',
    marginBottom: 16,
  },
  modalInput: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: '#1F2937',
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },
  modalBtnCancel: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
  },
  modalBtnCancelText: {
    color: '#6B7280',
    fontWeight: '700',
  },
  modalBtnSave: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: '#8B5CF6',
  },
  modalBtnSaveText: {
    color: 'white',
    fontWeight: '700',
  },
  plannerDayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  plannerDayText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4B5563',
  },
  plannerDateText: {
    fontSize: 14,
    color: '#9CA3AF',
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
