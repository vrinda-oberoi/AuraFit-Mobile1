import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Platform,
  ActivityIndicator,
  RefreshControl,
  TextInput,
  Alert,
  TouchableOpacity,
  Dimensions
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import Toast from 'react-native-toast-message';
import ScreenContainer from '../../components/ScreenContainer';
import AppHeader from '../../components/AppHeader';
import Skeleton from '../../components/Skeleton';
import { useAuth } from '../../context/AuthContext';
import plannerService, { Planner, PlannerDay } from '../../services/plannerService';

const { width } = Dimensions.get('window');
const SCREEN_PADDING = 20;
const CARD_RADIUS = 24;

// --- Reusable Components ---

const StatsCard = ({ value, label, color }: { value: string; label: string; color: string }) => (
  <View style={styles.statsCard}>
    <Text style={[styles.statsValue, { color }]}>{value}</Text>
    <Text style={styles.statsLabel}>{label}</Text>
  </View>
);

const EmptyDayCard = () => (
  <View style={styles.emptyCard}>
    <View style={styles.emptyCardBorder}>
      <View style={styles.plusIconCircle}>
        <MaterialCommunityIcons name="calendar-blank" size={24} color="#8B5CF6" />
      </View>
      <Text style={styles.emptyCardText}>No Outfit Planned</Text>
    </View>
  </View>
);

const FilledDayCard = ({ item, onView, onStatusChange, onRemove, onNotesChange }: { item: PlannerDay; onView: () => void; onStatusChange: (s: string) => void; onRemove: () => void; onNotesChange: (n: string) => void }) => {
  const images = [];
  if (item.outfit?.top?.image) images.push(item.outfit.top.image);
  if (item.outfit?.bottom?.image) images.push(item.outfit.bottom.image);
  if (item.outfit?.shoes?.image || item.outfit?.footwear?.image) images.push(item.outfit.shoes?.image || item.outfit.footwear?.image);
  if (item.outfit?.accessory?.image) images.push(item.outfit.accessory.image);
  if (item.outfit?.outerwear?.image) images.push(item.outfit.outerwear.image);
  
  const displayImages = images.slice(0, 4);
  const description = [item.outfit?.top?.name, item.outfit?.bottom?.name].filter(Boolean).join(', ') + '...';

  const [notes, setNotes] = useState(item.notes);

  return (
    <View style={styles.filledCard}>
      <TouchableOpacity activeOpacity={0.9} onPress={onView}>
        <View style={styles.filledContentRow}>
          <View style={styles.filledImageGrid}>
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
          </View>
          <View style={styles.filledInfo}>
            <View style={styles.badgeRow}>
              <View style={styles.occasionBadge}>
                <Text style={styles.occasionText}>{item.occasion}</Text>
              </View>
              <View style={styles.weatherBadge}>
                <MaterialCommunityIcons name="weather-partly-cloudy" size={14} color="#8B5CF6" />
                <Text style={styles.weatherText}>{item.weather || 'Any'}</Text>
              </View>
            </View>
            <Text style={styles.outfitDescription} numberOfLines={2}>{description}</Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color="#9CA3AF" />
        </View>
      </TouchableOpacity>
      
      {/* Actions row */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, paddingHorizontal: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
           <TouchableOpacity 
              style={{ flexDirection: 'row', alignItems: 'center', marginRight: 16 }}
              onPress={() => onStatusChange(item.status === 'Worn' ? 'Planned' : 'Worn')}
           >
              <MaterialCommunityIcons name={item.status === 'Worn' ? 'check-circle' : 'check-circle-outline'} size={20} color={item.status === 'Worn' ? '#10B981' : '#9CA3AF'} />
              <Text style={{ marginLeft: 4, color: item.status === 'Worn' ? '#10B981' : '#6B7280', fontSize: 12 }}>{item.status === 'Worn' ? 'Worn' : 'Mark Worn'}</Text>
           </TouchableOpacity>
           <TouchableOpacity 
              style={{ flexDirection: 'row', alignItems: 'center' }}
              onPress={() => onStatusChange(item.status === 'Skipped' ? 'Planned' : 'Skipped')}
           >
              <MaterialCommunityIcons name={item.status === 'Skipped' ? 'close-circle' : 'close-circle-outline'} size={20} color={item.status === 'Skipped' ? '#EF4444' : '#9CA3AF'} />
              <Text style={{ marginLeft: 4, color: item.status === 'Skipped' ? '#EF4444' : '#6B7280', fontSize: 12 }}>{item.status === 'Skipped' ? 'Skipped' : 'Skip'}</Text>
           </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={onRemove}>
          <MaterialCommunityIcons name="trash-can-outline" size={20} color="#EF4444" />
        </TouchableOpacity>
      </View>
      
      {/* Notes */}
      <View style={{ marginTop: 12, borderTopWidth: 1, borderTopColor: '#F3F4F6', paddingTop: 12 }}>
         <TextInput
            placeholder="Add notes (e.g. Gym Day, Presentation)..."
            style={{ fontSize: 12, color: '#4B5563', padding: 4, backgroundColor: '#F9FAFB', borderRadius: 8 }}
            value={notes}
            onChangeText={setNotes}
            onBlur={() => onNotesChange(notes)}
         />
      </View>
    </View>
  );
};

export default function WeeklyPlannerScreen({ navigation }: any) {
  const { planner, isDataLoading, refreshPlanner } = useAuth();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const fetchPlanner = async () => {
    try {
      await refreshPlanner();
    } catch (error: any) {
      Toast.show({ type: 'error', text1: error.message });
    } finally {
      setIsRefreshing(false);
    }
  };

  const onRefresh = useCallback(() => {
    setIsRefreshing(true);
    fetchPlanner();
  }, []);

  const handleGenerateWeek = async () => {
    setIsGenerating(true);
    try {
      await plannerService.generateWeek();
      await refreshPlanner();
      Toast.show({ type: 'success', text1: 'AI has planned your week!' });
    } catch (error: any) {
      Toast.show({ type: 'error', text1: error.message });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleStatusChange = async (dayId: string, newStatus: string) => {
    if (!planner) return;
    try {
      await plannerService.updateDay(dayId, { status: newStatus as any });
      await refreshPlanner();
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };
  
  const handleNotesChange = async (dayId: string, newNotes: string) => {
    if (!planner) return;
    try {
      await plannerService.updateDay(dayId, { notes: newNotes });
      await refreshPlanner();
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const handleRemove = (dayId: string) => {
    Alert.alert('Clear Day', 'Remove this outfit from your planner?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: async () => {
          try {
            await plannerService.clearDay(dayId);
            await refreshPlanner();
          } catch (error: any) {
            Alert.alert('Error', error.message);
          }
      }}
    ]);
  };

  const handleView = (item: PlannerDay) => {
    if (!item.outfit) return;
    const outfitData = {
      outfit: {
        top: item.outfit.top ? { clothingItem: item.outfit.top } : null,
        bottom: item.outfit.bottom ? { clothingItem: item.outfit.bottom } : null,
        shoes: item.outfit.shoes || item.outfit.footwear ? { clothingItem: item.outfit.shoes || item.outfit.footwear } : null,
        accessories: item.outfit.accessory ? { clothingItem: item.outfit.accessory } : null,
        outerwear: item.outfit.outerwear ? { clothingItem: item.outfit.outerwear } : null,
      },
      analysis: {
        overallScore: item.outfit.overallScore || 90,
        summary: item.outfit.explanations?.length > 0 ? item.outfit.explanations[0] : 'Planned Outfit',
        breakdown: { Weather: 90, Color: 90, Occasion: 90, Style: 90, Comfort: 90 },
      }
    };
    navigation.navigate('OutfitPreview', {
      outfitData,
      generationParams: { occasion: item.occasion, weather: item.weather },
      isSavedView: true
    });
  };

  if (isDataLoading && !isRefreshing) {
    return (
      <ScreenContainer style={styles.container}>
        <AppHeader showBack={true} showLogo={true} showMore={true} onBackPress={() => navigation.goBack()} />
        <ScrollView style={styles.scrollContent}>
          <View style={styles.titleSection}>
            <Skeleton height={32} width="50%" style={{ marginBottom: 8 }} />
            <Skeleton height={14} width="80%" />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
            <Skeleton height={80} style={{ flex: 1, marginHorizontal: 4 }} borderRadius={16} />
            <Skeleton height={80} style={{ flex: 1, marginHorizontal: 4 }} borderRadius={16} />
            <Skeleton height={80} style={{ flex: 1, marginHorizontal: 4 }} borderRadius={16} />
          </View>
          {[1, 2, 3].map(key => (
            <View key={key} style={{ marginBottom: 20 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
                <Skeleton height={20} width={100} />
                <Skeleton height={14} width={80} />
              </View>
              <View style={styles.filledCard}>
                <Skeleton height={120} borderRadius={16} />
              </View>
            </View>
          ))}
        </ScrollView>
      </ScreenContainer>
    );
  }

  const plannedDays = planner?.days?.filter((d: any) => d.outfit).length || 0;
  const completedDays = planner?.days?.filter((d: any) => d.status === 'Worn').length || 0;
  const skippedDays = planner?.days?.filter((d: any) => d.status === 'Skipped').length || 0;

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
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} tintColor="#8B5CF6" />}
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
        </View>

        {/* Statistics Cards */}
        <View style={styles.statsRow}>
          <StatsCard value={`${plannedDays}/7`} label="Planned" color="#8B5CF6" />
          <StatsCard value={completedDays.toString()} label="Completed" color="#10B981" />
          <StatsCard value={skippedDays.toString()} label="Skipped" color="#EF4444" />
        </View>

        {/* Generate AI Button */}
        <TouchableOpacity 
          style={styles.generateBtn}
          onPress={handleGenerateWeek}
          disabled={isGenerating}
        >
          <LinearGradient 
            colors={['#8B5CF6', '#D946EF']} 
            start={{ x: 0, y: 0 }} 
            end={{ x: 1, y: 0 }}
            style={styles.generateGradient}
          >
            {isGenerating ? (
              <ActivityIndicator color="white" />
            ) : (
              <>
                <MaterialCommunityIcons name="magic-staff" size={22} color="white" />
                <Text style={styles.generateText}>✨ Generate My Week</Text>
              </>
            )}
          </LinearGradient>
        </TouchableOpacity>

        {/* Days List */}
        <View style={styles.plannerList}>
          {planner?.days?.map((dayItem: any) => (
            <View key={dayItem.date} style={styles.dayEntry}>
              {/* Day Header */}
              <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12}}>
                <View style={styles.dayLabelContainer}>
                  <Text style={styles.dayName}>{dayItem.dayOfWeek}</Text>
                  <Text style={styles.dayDate}>{new Date(dayItem.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</Text>
                </View>
                {dayItem.status !== 'Planned' && (
                   <Text style={{ fontSize: 12, color: dayItem.status === 'Worn' ? '#10B981' : '#EF4444', fontWeight: 'bold' }}>
                     {dayItem.status}
                   </Text>
                )}
              </View>

              {/* Day Card */}
              {dayItem.outfit ? (
                <FilledDayCard 
                  item={dayItem} 
                  onView={() => handleView(dayItem)}
                  onStatusChange={(s) => handleStatusChange(dayItem.date, s)}
                  onRemove={() => handleRemove(dayItem.date)}
                  onNotesChange={(n) => handleNotesChange(dayItem.date, n)}
                />
              ) : (
                <EmptyDayCard />
              )}
            </View>
          ))}
        </View>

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
  generateBtn: {
    marginBottom: 24,
    borderRadius: 16,
    overflow: 'hidden',
  },
  generateGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  generateText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '800',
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
