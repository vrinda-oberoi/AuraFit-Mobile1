import React from 'react';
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

// --- Types & Dummy Data ---

interface OutfitItem {
  id: string;
  category: string;
  name: string;
  image: string;
}

const OUTFIT_ITEMS: OutfitItem[] = [
  { id: '1', category: 'TOP', name: 'Lavender Shirt', image: 'https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?auto=format&fit=crop&q=80&w=300' },
  { id: '2', category: 'BOTTOM', name: 'Beige Trousers', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=300' },
  { id: '3', category: 'SHOES', name: 'White Sneakers', image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=300' },
  { id: '4', category: 'ACCESSORIES', name: 'Beige Handbag', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=300' },
];

// --- Reusable Components ---

const InfoChip = ({ icon, title, value }: { icon: any; title: string; value: string }) => (
  <View style={styles.infoChip}>
    <View style={styles.infoIconBg}>
      <MaterialCommunityIcons name={icon} size={18} color="#8B5CF6" />
    </View>
    <View>
      <Text style={styles.infoTitle}>{title}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  </View>
);

const OutfitItemCard = ({ item }: { item: OutfitItem }) => (
  <View style={styles.itemCard}>
    <Text style={styles.itemCategory}>{item.category}</Text>
    <View style={styles.itemImageContainer}>
      <Image source={{ uri: item.image }} style={styles.itemImage} />
    </View>
    <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
    <TouchableOpacity style={styles.replaceBtn}>
      <MaterialCommunityIcons name="cached" size={14} color="#8B5CF6" />
      <Text style={styles.replaceBtnText}>Replace</Text>
    </TouchableOpacity>
  </View>
);

const ActionButton = ({ icon, label, onPress }: { icon: any; label: string; onPress?: () => void }) => (
  <TouchableOpacity style={styles.actionBtn} onPress={onPress}>
    <MaterialCommunityIcons name={icon} size={24} color="#8B5CF6" />
    <Text style={styles.actionLabel}>{label}</Text>
  </TouchableOpacity>
);

export default function OutfitPreviewScreen({ navigation }: any) {
  return (
    <ScreenContainer style={styles.container}>
      <AppHeader
        showBack={true}
        showLogo={true}
        showFavorite={true}
        showShare={true}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Page Title Section */}
        <View style={styles.pageHeader}>
           <Text style={styles.pageTitle}>Your AI Outfit ✨</Text>
           <Text style={styles.pageSubtitle}>Generated just for you</Text>
        </View>

        {/* Outfit Summary Chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.infoScroll}>
          <InfoChip icon="party-popper" title="Occasion" value="Casual" />
          <InfoChip icon="weather-partly-cloudy" title="Weather" value="26°C Cloudy" />
          <InfoChip icon="emoticon-outline" title="Mood" value="Confident" />
          <InfoChip icon="palette-outline" title="Style" value="Minimal" />
        </ScrollView>

        {/* Avatar Preview Card */}
        <View style={styles.avatarCard}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800' }} 
            style={styles.avatarImage} 
            resizeMode="cover"
          />
          
          {/* Floating Left Buttons */}
          <View style={styles.avatarFloatingLeft}>
            <TouchableOpacity style={styles.avatarFloatingBtn}>
              <MaterialCommunityIcons name="rotate-3d-variant" size={20} color="#8B5CF6" />
              <Text style={styles.avatarBtnText}>View 360°</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.avatarFloatingBtn, { marginTop: 12 }]}>
              <MaterialCommunityIcons name="hanger" size={20} color="#8B5CF6" />
              <Text style={styles.avatarBtnText}>Fit Preview</Text>
            </TouchableOpacity>
          </View>

          {/* Floating Right Button */}
          <TouchableOpacity style={styles.regenerateBtn}>
            <MaterialCommunityIcons name="cached" size={20} color="#8B5CF6" />
            <Text style={styles.avatarBtnText}>Regenerate All</Text>
          </TouchableOpacity>

          {/* Why this outfit? card */}
          <View style={styles.explanationCard}>
            <View style={styles.explanationHeader}>
              <MaterialCommunityIcons name="star-four-points" size={16} color="#8B5CF6" />
              <Text style={styles.explanationTitle}>Why this outfit?</Text>
            </View>
            <Text style={styles.explanationText}>
              This look is balanced for the weather and occasion. Light fabrics and soft tones keep it fresh and effortlessly stylish.
            </Text>
          </View>
        </View>

        {/* Outfit Items Grid */}
        <View style={styles.itemsGrid}>
          {OUTFIT_ITEMS.map((item) => (
            <OutfitItemCard key={item.id} item={item} />
          ))}
        </View>

        {/* Action Section */}
        <Text style={styles.sectionTitle}>ACTIONS</Text>
        <View style={styles.actionGrid}>
          <ActionButton icon="heart-outline" label="Save Look" onPress={() => navigation.navigate('OutfitHistory')} />
          <ActionButton icon="calendar-plus" label="Add to Planner" onPress={() => navigation.navigate('MainTabs', { screen: 'PlannerTab' })} />
          <ActionButton icon="note-edit-outline" label="Add Notes" />
          <ActionButton icon="share-variant-outline" label="Share" />
          <ActionButton icon="dots-horizontal" label="More" />
        </View>

        {/* Style Panel Card */}
        <TouchableOpacity activeOpacity={0.9}>
          <LinearGradient
            colors={['#8B5CF6', '#D946EF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.stylePanel}
          >
            <View style={styles.stylePanelLeft}>
              <View style={styles.stylePanelIconBg}>
                <MaterialCommunityIcons name="palette-swatch-outline" size={24} color="white" />
              </View>
              <View>
                <Text style={styles.stylePanelTitle}>Style Panel</Text>
                <Text style={styles.stylePanelSubtitle}>Customize & refine this outfit</Text>
              </View>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={28} color="white" />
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
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: 10,
  },
  pageHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1F2937',
  },
  pageSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },
  infoScroll: {
    marginBottom: 24,
    marginHorizontal: -SCREEN_PADDING,
    paddingHorizontal: SCREEN_PADDING,
  },
  infoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 16,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.03, shadowRadius: 4 },
      android: { elevation: 1 },
    }),
  },
  infoIconBg: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#F5F3FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  infoTitle: {
    fontSize: 9,
    fontWeight: '700',
    color: '#9CA3AF',
    textTransform: 'uppercase',
  },
  infoValue: {
    fontSize: 12,
    fontWeight: '700',
    color: '#374151',
  },
  avatarCard: {
    width: '100%',
    height: 480,
    borderRadius: CARD_RADIUS,
    backgroundColor: '#F3F4F6',
    overflow: 'hidden',
    marginBottom: 24,
    position: 'relative',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  avatarFloatingLeft: {
    position: 'absolute',
    top: 20,
    left: 20,
  },
  avatarFloatingBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  regenerateBtn: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  avatarBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#4B5563',
    marginLeft: 8,
  },
  explanationCard: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 180,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#F3E8FF',
  },
  explanationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  explanationTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#8B5CF6',
    marginLeft: 6,
  },
  explanationText: {
    fontSize: 10,
    color: '#4B5563',
    lineHeight: 14,
  },
  itemsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  itemCard: {
    width: (width - SCREEN_PADDING * 2 - 12) / 4,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 8,
    alignItems: 'center',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.04, shadowRadius: 8 },
      android: { elevation: 2 },
    }),
  },
  itemCategory: {
    fontSize: 8,
    fontWeight: '800',
    color: '#9CA3AF',
    marginBottom: 6,
  },
  itemImageContainer: {
    width: '100%',
    height: 60,
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    marginBottom: 8,
    overflow: 'hidden',
  },
  itemImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  itemName: {
    fontSize: 10,
    fontWeight: '700',
    color: '#374151',
    textAlign: 'center',
    marginBottom: 8,
  },
  replaceBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F3FF',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
    width: '100%',
    justifyContent: 'center',
  },
  replaceBtnText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#8B5CF6',
    marginLeft: 4,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B5CF6',
    letterSpacing: 1,
    marginBottom: 16,
  },
  actionGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  actionBtn: {
    width: (width - SCREEN_PADDING * 2 - 40) / 5,
    backgroundColor: 'white',
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.03, shadowRadius: 5 },
      android: { elevation: 1 },
    }),
  },
  actionLabel: {
    fontSize: 8,
    fontWeight: '700',
    color: '#4B5563',
    textAlign: 'center',
    marginTop: 6,
  },
  stylePanel: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderRadius: CARD_RADIUS,
    ...Platform.select({
      ios: { shadowColor: '#8B5CF6', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.2, shadowRadius: 15 },
      android: { elevation: 8 },
    }),
  },
  stylePanelLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stylePanelIconBg: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  stylePanelTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: 'white',
  },
  stylePanelSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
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
