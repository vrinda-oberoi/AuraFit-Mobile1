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
  Share,
  Modal,
  TextInput,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import ScreenContainer from '../../components/ScreenContainer';
import AppHeader from '../../components/AppHeader';
import { useAuth } from '../../context/AuthContext';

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

// Data will be dynamic now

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

import outfitService from '../../services/outfitService';
import { storageService } from '../../services/storageService';
import { useState, useEffect } from 'react';
import { Alert, ActivityIndicator } from 'react-native';

export default function OutfitPreviewScreen({ route, navigation }: any) {
  const { refreshOutfits } = useAuth();
  const [outfitData, setOutfitData] = useState(route.params?.outfitData);
  const [isRegenerating, setIsRegenerating] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isNotesModalVisible, setIsNotesModalVisible] = useState(false);
  const [notes, setNotes] = useState('');

  const outfit = outfitData?.outfit || {};
  const analysis = outfitData?.analysis || {};
  const generationParams = route.params?.generationParams || {};
  const isSavedView = route.params?.isSavedView;
  
  // Load local notes if any
  useEffect(() => {
    const loadNotes = async () => {
      // Use stringified outfit as a semi-unique key for this generated look
      // (in production you would use a proper ID if available before saving)
      const key = `notes_generated_${outfit.top?.clothingItem?._id || 'temp'}`;
      const savedNotes = await storageService.loadData(key);
      if (savedNotes) setNotes(savedNotes);
    };
    loadNotes();
  }, [outfitData]);

  const handleRegenerateAll = async () => {
    setIsRegenerating('all');
    try {
      const newData = await outfitService.generateOutfit(generationParams);
      setOutfitData(newData);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to regenerate outfit.');
    } finally {
      setIsRegenerating(null);
    }
  };

  const handleReplace = async (category: string) => {
    setIsRegenerating(category);
    try {
      const newData = await outfitService.generateOutfit({
        regenerateItem: category.toLowerCase(),
        existingOutfit: outfit
      });
      setOutfitData(newData);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to regenerate item.');
    } finally {
      setIsRegenerating(null);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // mapping our GeneratedOutfit to backend Outfit schema
      const payload: any = {
        name: `AI Outfit - ${new Date().toLocaleDateString()}`,
        occasion: generationParams.occasion || 'Generated',
        weather: generationParams.weather,
        explanations: analysis.summary ? [analysis.summary] : [],
      };
      if (outfit.top) payload.top = outfit.top.clothingItem;
      if (outfit.bottom) payload.bottom = outfit.bottom.clothingItem;
      if (outfit.shoes) payload.footwear = outfit.shoes.clothingItem; // Backend expects 'footwear' based on our schema check
      if (outfit.accessories) payload.accessory = outfit.accessories.clothingItem;
      if (outfit.outerwear) payload.outerwear = outfit.outerwear.clothingItem;

      await outfitService.saveOutfit(payload);
      await refreshOutfits();
      navigation.goBack();
      Alert.alert('Success', 'Outfit saved to your history!');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to save outfit.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleShare = async () => {
    try {
      const message = `Check out my new AI-generated outfit from AuraFit!\nOccasion: ${generationParams.occasion || 'Casual'}\nWeather: ${generationParams.weather || 'Any'}\n\nTop: ${outfit.top?.clothingItem?.name || 'N/A'}\nBottom: ${outfit.bottom?.clothingItem?.name || 'N/A'}`;
      await Share.share({ message });
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const handleSaveNotes = async () => {
    const key = `notes_generated_${outfit.top?.clothingItem?._id || 'temp'}`;
    await storageService.saveData(key, notes);
    setIsNotesModalVisible(false);
  };

  const currentItems = [];
  if (outfit.top) currentItems.push({ id: 'top', category: 'TOP', name: outfit.top.clothingItem.name, image: outfit.top.clothingItem.image || 'https://via.placeholder.com/300', exp: outfit.top.explanation });
  if (outfit.bottom) currentItems.push({ id: 'bottom', category: 'BOTTOM', name: outfit.bottom.clothingItem.name, image: outfit.bottom.clothingItem.image || 'https://via.placeholder.com/300', exp: outfit.bottom.explanation });
  if (outfit.shoes) currentItems.push({ id: 'shoes', category: 'SHOES', name: outfit.shoes.clothingItem.name, image: outfit.shoes.clothingItem.image || 'https://via.placeholder.com/300', exp: outfit.shoes.explanation });
  if (outfit.accessories) currentItems.push({ id: 'accessories', category: 'ACCESSORIES', name: outfit.accessories.clothingItem.name, image: outfit.accessories.clothingItem.image || 'https://via.placeholder.com/300', exp: outfit.accessories.explanation });
  if (outfit.outerwear) currentItems.push({ id: 'outerwear', category: 'OUTERWEAR', name: outfit.outerwear.clothingItem.name, image: outfit.outerwear.clothingItem.image || 'https://via.placeholder.com/300', exp: outfit.outerwear.explanation });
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
          <InfoChip icon="star" title="Match" value={`${analysis?.overallScore || 90}%`} />
          <InfoChip icon="weather-partly-cloudy" title="Weather" value={`${analysis?.breakdown?.Weather || 90}`} />
          <InfoChip icon="palette-outline" title="Color" value={`${analysis?.breakdown?.Color || 90}`} />
          <InfoChip icon="party-popper" title="Occasion" value={`${analysis?.breakdown?.Occasion || 90}`} />
          <InfoChip icon="tshirt-crew" title="Style" value={`${analysis?.breakdown?.Style || 90}`} />
        </ScrollView>

        {/* Avatar Preview Card */}
        <View style={styles.avatarCard}>
          <View style={styles.layeredPreview}>
            {outfit.outerwear && (
              <View style={[styles.layerItem, styles.layerOuterwear]}>
                 <Image source={{ uri: outfit.outerwear.clothingItem.image || 'https://via.placeholder.com/300' }} style={styles.layerImage} resizeMode="contain" />
              </View>
            )}
            {outfit.top && (
              <View style={[styles.layerItem, styles.layerTop]}>
                 <Image source={{ uri: outfit.top.clothingItem.image || 'https://via.placeholder.com/300' }} style={styles.layerImage} resizeMode="contain" />
              </View>
            )}
            {outfit.bottom && (
              <View style={[styles.layerItem, styles.layerBottom]}>
                 <Image source={{ uri: outfit.bottom.clothingItem.image || 'https://via.placeholder.com/300' }} style={styles.layerImage} resizeMode="contain" />
              </View>
            )}
            {outfit.shoes && (
              <View style={[styles.layerItem, styles.layerShoes]}>
                 <Image source={{ uri: outfit.shoes.clothingItem.image || 'https://via.placeholder.com/300' }} style={styles.layerImage} resizeMode="contain" />
              </View>
            )}
            {outfit.accessories && (
              <View style={[styles.layerItem, styles.layerAccessories]}>
                 <Image source={{ uri: outfit.accessories.clothingItem.image || 'https://via.placeholder.com/300' }} style={styles.layerImage} resizeMode="contain" />
              </View>
            )}
          </View>
          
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
          <TouchableOpacity 
            style={styles.regenerateBtn} 
            onPress={handleRegenerateAll}
            disabled={isRegenerating === 'all'}
          >
            {isRegenerating === 'all' ? (
               <ActivityIndicator size="small" color="#8B5CF6" />
            ) : (
               <MaterialCommunityIcons name="cached" size={20} color="#8B5CF6" />
            )}
            <Text style={styles.avatarBtnText}>Regenerate All</Text>
          </TouchableOpacity>

          {/* Why this outfit? card */}
          <View style={styles.explanationCard}>
            <View style={styles.explanationHeader}>
              <MaterialCommunityIcons name="star-four-points" size={16} color="#8B5CF6" />
              <Text style={styles.explanationTitle}>Why this outfit?</Text>
            </View>
            <Text style={styles.explanationText}>
              {analysis?.summary || 'This look is balanced for the weather and occasion.'}
            </Text>
          </View>
        </View>
        
        {/* Recommendations */}
        {analysis?.recommendations && analysis.recommendations.length > 0 && (
          <View style={styles.recommendationsCard}>
            <View style={styles.recommendationsHeader}>
              <MaterialCommunityIcons name="lightbulb-on-outline" size={18} color="#F59E0B" />
              <Text style={styles.recommendationsTitle}>Stylist Tips</Text>
            </View>
            {analysis.recommendations.map((rec: string, index: number) => (
              <Text key={index} style={styles.recommendationText}>• {rec}</Text>
            ))}
          </View>
        )}

        {/* Outfit Items Grid */}
        <View style={styles.itemsGrid}>
          {currentItems.map((item) => (
            <View key={item.id} style={styles.itemCard}>
              <Text style={styles.itemCategory}>{item.category}</Text>
              <View style={styles.itemImageContainer}>
                <Image source={{ uri: item.image }} style={styles.itemImage} />
              </View>
              <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
              <Text style={styles.itemExp} numberOfLines={2}>{item.exp}</Text>
              <TouchableOpacity 
                style={styles.replaceBtn}
                onPress={() => handleReplace(item.id)}
                disabled={isRegenerating === item.id}
              >
                {isRegenerating === item.id ? (
                  <ActivityIndicator size="small" color="#8B5CF6" />
                ) : (
                  <>
                    <MaterialCommunityIcons name="cached" size={14} color="#8B5CF6" />
                    <Text style={styles.replaceBtnText}>Replace</Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Action Section */}
        <Text style={styles.sectionTitle}>ACTIONS</Text>
        <View style={styles.actionGrid}>
          {!isSavedView ? (
            <ActionButton icon="heart-outline" label={isSaving ? "Saving..." : "Save Look"} onPress={handleSave} />
          ) : (
             <ActionButton icon="trash-can-outline" label="Delete" onPress={() => {
                Alert.alert('Delete Outfit', 'Are you sure you want to delete this outfit?', [
                  { text: 'Cancel', style: 'cancel' },
                  { text: 'Delete', style: 'destructive', onPress: async () => {
                      try {
                        setIsLoading(true);
                        await outfitService.deleteOutfit(outfitData.id || outfitData._id);
                        await refreshOutfits();
                        navigation.goBack();
                      } catch (error: any) {
                        Alert.alert('Error', 'Failed to delete outfit');
                      } finally {
                        setIsLoading(false);
                      }
                  } }
                ]);
             }} />
          )}
          <ActionButton icon="calendar-plus" label="Add to Planner" onPress={() => {
            Alert.alert('Planner', 'Select a date to save this outfit.', [
              { text: 'Today', onPress: handleSave },
              { text: 'Tomorrow', onPress: handleSave },
              { text: 'Cancel', style: 'cancel' }
            ]);
          }} />
          <ActionButton icon="note-edit-outline" label="Add Notes" onPress={() => setIsNotesModalVisible(true)} />
          <ActionButton icon="share-variant-outline" label="Share" onPress={handleShare} />
          <ActionButton icon="dots-horizontal" label="More" />
        </View>

        {/* Notes Modal */}
        <Modal
          visible={isNotesModalVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setIsNotesModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Add Notes</Text>
              <TextInput
                style={styles.notesInput}
                multiline
                numberOfLines={4}
                placeholder="e.g. Great for college, wear with white watch..."
                value={notes}
                onChangeText={setNotes}
              />
              <View style={styles.modalActions}>
                <TouchableOpacity style={styles.modalBtnCancel} onPress={() => setIsNotesModalVisible(false)}>
                  <Text style={styles.modalBtnTextCancel}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.modalBtnSave} onPress={handleSaveNotes}>
                  <Text style={styles.modalBtnTextSave}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 24,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1F2937',
    marginBottom: 16,
  },
  notesInput: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 16,
    height: 120,
    textAlignVertical: 'top',
    fontSize: 14,
    color: '#374151',
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  modalBtnCancel: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 12,
  },
  modalBtnTextCancel: {
    color: '#6B7280',
    fontWeight: '600',
  },
  modalBtnSave: {
    backgroundColor: '#8B5CF6',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  modalBtnTextSave: {
    color: 'white',
    fontWeight: '700',
  },
  layeredPreview: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  layerItem: {
    width: 140,
    height: 140,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 10,
    marginVertical: -10,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8 },
      android: { elevation: 4 },
    }),
  },
  layerTop: {
    zIndex: 3,
  },
  layerOuterwear: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 2,
    width: 120,
    height: 120,
  },
  layerBottom: {
    zIndex: 1,
    marginTop: -20,
  },
  layerShoes: {
    zIndex: 0,
    width: 100,
    height: 100,
  },
  layerAccessories: {
    position: 'absolute',
    top: 150,
    right: 20,
    zIndex: 4,
    width: 100,
    height: 100,
  },
  layerImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  recommendationsCard: {
    backgroundColor: '#FEF3C7',
    padding: 16,
    borderRadius: 16,
    marginBottom: 24,
  },
  recommendationsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  recommendationsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#92400E',
    marginLeft: 6,
  },
  recommendationText: {
    fontSize: 12,
    color: '#B45309',
    marginTop: 4,
    lineHeight: 18,
  },
  itemExp: {
    fontSize: 9,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 2,
    marginBottom: 8,
    paddingHorizontal: 4,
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
