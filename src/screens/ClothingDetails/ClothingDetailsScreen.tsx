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
  Alert,
} from 'react-native';
import wardrobeService, { ClothingItem } from '../../services/wardrobeService';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import ScreenContainer from '../../components/ScreenContainer';
import AppHeader from '../../components/AppHeader';
import { useAuth } from '../../context/AuthContext';

const { width } = Dimensions.get('window');
const SCREEN_PADDING = 20;
const CARD_RADIUS = 24;

// --- Types & Dummy Data ---

interface DetailItem {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  label: string;
  value: string;
  type?: 'text' | 'color' | 'confidence';
  colors?: string[];
  percentage?: number;
}

// We will generate AI_DETAILS dynamically inside the component based on the item data

// --- Reusable Components ---

const DetailRow = ({ item }: { item: DetailItem }) => (
  <View style={styles.detailItem}>
    <View style={styles.detailIconBg}>
      <MaterialCommunityIcons name={item.icon} size={18} color="#8B5CF6" />
    </View>
    <View style={styles.detailTextContainer}>
      <Text style={styles.detailLabel}>{item.label}</Text>
      {item.type === 'color' ? (
        <View style={styles.colorRow}>
          {item.colors?.map((color, idx) => (
            <View key={idx} style={[styles.colorCircle, { backgroundColor: color }]} />
          ))}
        </View>
      ) : item.type === 'confidence' ? (
        <View style={styles.confidenceRow}>
          <Text style={styles.detailValue}>{item.value}</Text>
          <View style={styles.confidenceBarBg}>
            <LinearGradient
              colors={['#8B5CF6', '#D946EF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.confidenceBarFill, { width: `${item.percentage}%` as `${number}%` }]}
            />
          </View>
        </View>
      ) : (
        <Text style={styles.detailValue}>{item.value}</Text>
      )}
    </View>
  </View>
);

export default function ClothingDetailsScreen({ route, navigation }: any) {
  const { refreshWardrobe } = useAuth();
  const [isDeleting, setIsDeleting] = useState(false);
  const item: ClothingItem = route.params?.clothingItem;

  if (!item) {
    return (
      <ScreenContainer style={styles.container}>
        <AppHeader showBack={true} onBackPress={() => navigation.goBack()} />
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text>Item not found.</Text>
        </View>
      </ScreenContainer>
    );
  }

  const handleDelete = () => {
    Alert.alert(
      "Delete Clothing",
      "Are you sure you want to delete this item?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Delete", 
          style: "destructive",
          onPress: async () => {
            try {
              setIsDeleting(true);
              await wardrobeService.deleteClothing(item._id);
              await refreshWardrobe();
              navigation.goBack();
            } catch (error: any) {
              setIsDeleting(false);
              Alert.alert("Error", error.message || "Failed to delete item");
            }
          }
        }
      ]
    );
  };

  const AI_DETAILS: DetailItem[] = [
    { icon: 'view-grid-outline', label: 'Category', value: item.category || 'N/A' },
    { icon: 'palette-outline', label: 'Color', value: item.color || 'N/A' },
    { icon: 'tshirt-v', label: 'Sleeve Length', value: item.sleeve || 'N/A' },
    { icon: 'format-vertical-align-top', label: 'Neck Type', value: item.neck || 'N/A' },
    { icon: 'texture', label: 'Material', value: item.fabric || 'N/A' },
    { icon: 'tshirt-crew-outline', label: 'Fit', value: item.fit || 'N/A' },
    { icon: 'format-list-bulleted-type', label: 'Pattern', value: item.pattern || 'N/A' },
    { icon: 'star-outline', label: 'Style', value: item.style || 'N/A' },
    { icon: 'tag-outline', label: 'Brand', value: item.brand || 'N/A' },
    { icon: 'calendar-outline', label: 'Occasion', value: item.occasion || 'N/A' },
    { icon: 'weather-sunny', label: 'Season', value: item.season || 'N/A' },
  ];

  return (
    <ScreenContainer style={styles.container}>
      <AppHeader
        showBack={true}
        onBackPress={() => navigation.goBack()}
        showFavorite={true}
        showMore={true}
      />
      
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Image Gallery */}
        <View style={styles.galleryContainer}>
          <Image 
            source={{ uri: item.image || 'https://via.placeholder.com/800' }} 
            style={styles.mainImage}
            resizeMode="cover"
          />
          <View style={styles.paginationBadge}>
            <Text style={styles.paginationText}>1 / 1</Text>
          </View>
          <View style={styles.indicatorContainer}>
            <View style={[styles.indicator, styles.indicatorActive]} />
            <View style={styles.indicator} />
            <View style={styles.indicator} />
            <View style={styles.indicator} />
          </View>
        </View>

        {/* Item Info Header */}
        <View style={styles.infoRow}>
          <View style={styles.infoText}>
            <Text style={styles.itemName}>{item.name}</Text>
            <View style={styles.badgeRow}>
              <View style={styles.categoryBadge}>
                <MaterialCommunityIcons name="tshirt-crew" size={12} color="#8B5CF6" />
                <Text style={styles.categoryText}>{item.category || 'Clothing'}</Text>
              </View>
              {(item as any).isFavorite && (
                <View style={styles.favoriteBadge}>
                   <MaterialCommunityIcons name="heart" size={12} color="#EC4899" />
                   <Text style={styles.favoriteText}>Favorite</Text>
                </View>
              )}
            </View>
          </View>
          
          {/* Match Score Card */}
          <View style={styles.matchScoreCard}>
            <Text style={styles.matchLabel}>AI Match Score</Text>
            <MaterialCommunityIcons name="star-four-points" size={14} color="#D946EF" style={styles.sparkleIcon} />
            <View style={styles.scoreContainer}>
              <View style={styles.scoreCircle}>
                <Text style={styles.scoreValue}>95%</Text>
              </View>
              {/* SVG Ring would go here for visual fidelity */}
            </View>
            <Text style={styles.matchResult}>Great Match!</Text>
          </View>
        </View>

        {/* AI Detected Details */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <MaterialCommunityIcons name="star-four-points" size={18} color="#8B5CF6" />
              <Text style={styles.sectionTitle}>AI Detected Details</Text>
            </View>
            <View style={styles.aiBadge}>
              <Text style={styles.aiBadgeText}>AI Generated</Text>
            </View>
          </View>
          
          <View style={styles.detailsGrid}>
            {AI_DETAILS.map((item, index) => (
              <DetailRow key={index} item={item} />
            ))}
          </View>
        </View>

        {/* Notes Card */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <MaterialCommunityIcons name="note-edit-outline" size={18} color="#8B5CF6" />
              <Text style={styles.sectionTitle}>My Notes</Text>
            </View>
            <TouchableOpacity style={styles.editNoteBtn}>
              <MaterialCommunityIcons name="pencil" size={12} color="#8B5CF6" />
              <Text style={styles.editNoteText}>Edit Note</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.notesText}>
            {item.notes || 'No notes added for this item.'}
          </Text>
        </View>

        {/* Bottom Actions */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
            <MaterialCommunityIcons name="trash-can-outline" size={20} color="#EC4899" />
            <Text style={styles.deleteBtnText}>Delete Item</Text>
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('AddClothing', { editingItem: item })}>
            <LinearGradient
              colors={['#8B5CF6', '#D946EF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.editBtn}
            >
              <MaterialCommunityIcons name="pencil-outline" size={20} color="white" />
              <Text style={styles.editBtnText}>Edit Item</Text>
            </LinearGradient>
          </TouchableOpacity>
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
    paddingBottom: 12,
    backgroundColor: 'white',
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
    fontSize: 18,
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
    alignItems: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: 20,
  },
  galleryContainer: {
    width: '100%',
    height: 380,
    borderRadius: CARD_RADIUS,
    backgroundColor: '#F3F4F6',
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  mainImage: {
    width: '100%',
    height: '100%',
  },
  paginationBadge: {
    position: 'absolute',
    top: 20,
    left: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  paginationText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#374151',
  },
  indicatorContainer: {
    position: 'absolute',
    bottom: 20,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  indicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  indicatorActive: {
    width: 20,
    backgroundColor: '#8B5CF6',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  infoText: {
    flex: 1,
    marginRight: 16,
  },
  itemName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1F2937',
    marginBottom: 10,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F3FF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  categoryText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#8B5CF6',
    marginLeft: 6,
  },
  favoriteBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF1F2',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  favoriteText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#EC4899',
    marginLeft: 6,
  },
  matchScoreCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 16,
    width: 130,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
    position: 'relative',
  },
  matchLabel: {
    fontSize: 9,
    fontWeight: '800',
    color: '#374151',
    marginBottom: 12,
  },
  sparkleIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  scoreContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 5,
    borderColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  scoreCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1F2937',
  },
  matchResult: {
    fontSize: 10,
    fontWeight: '800',
    color: '#D946EF',
  },
  sectionCard: {
    backgroundColor: 'white',
    borderRadius: CARD_RADIUS,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#374151',
    letterSpacing: 0.5,
  },
  aiBadge: {
    backgroundColor: '#F5F3FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  aiBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#8B5CF6',
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  detailItem: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 12,
  },
  detailIconBg: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  detailTextContainer: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: '600',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1F2937',
  },
  colorRow: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 2,
  },
  colorCircle: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  confidenceRow: {
    flexDirection: 'column',
    gap: 4,
  },
  confidenceBarBg: {
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    width: '100%',
  },
  confidenceBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  editNoteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  editNoteText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#8B5CF6',
  },
  notesText: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
    fontWeight: '500',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    gap: 12,
  },
  deleteBtn: {
    flex: 1,
    height: 56,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FBCFE8',
    backgroundColor: 'white',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  deleteBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#EC4899',
  },
  editBtn: {
    width: (width - SCREEN_PADDING * 2 - 12) / 2,
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  editBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: 'white',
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
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#8B5CF6',
    marginTop: 4,
  },
});
