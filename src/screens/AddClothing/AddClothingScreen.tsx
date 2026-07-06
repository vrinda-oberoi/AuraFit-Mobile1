import React, { useState } from 'react';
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
  KeyboardAvoidingView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import wardrobeService from '../../services/wardrobeService';
import aiService, { AIAnalysisResult } from '../../services/aiService';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import ScreenContainer from '../../components/ScreenContainer';
import AppHeader from '../../components/AppHeader';
import { useAuth } from '../../context/AuthContext';

const { width } = Dimensions.get('window');
const SCREEN_PADDING = 20;
const CARD_RADIUS = 24;
const INPUT_HEIGHT = 50;

// Reusable Components
const SectionHeader = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <View style={styles.sectionHeader}>
    <View style={styles.titleRow}>
      <Text style={styles.pageTitle}>{title}</Text>
      <View style={styles.aiBadge}>
        <MaterialCommunityIcons name="star-four-points" size={14} color="#8B5CF6" />
        <Text style={styles.aiBadgeText}>AI POWERED</Text>
      </View>
    </View>
    <Text style={styles.pageSubtitle}>{subtitle}</Text>
  </View>
);

const InputField = ({ label, placeholder, value, onChangeText, halfWidth = false }: any) => (
  <View style={[styles.inputWrapper, halfWidth && { width: '48%' }]}>
    <Text style={styles.inputLabel}>{label}</Text>
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      placeholderTextColor="#9CA3AF"
      value={value}
      onChangeText={onChangeText}
    />
  </View>
);

const DropdownField = ({ label, placeholder, halfWidth = false, value, onChangeText }: any) => (
  <View style={[styles.inputWrapper, halfWidth && { width: '48%' }]}>
    <Text style={styles.inputLabel}>{label}</Text>
    <View style={styles.dropdown}>
      <TextInput
        style={{flex: 1, color: '#1F2937', fontSize: 14}}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  </View>
);

export default function AddClothingScreen({ route, navigation }: any) {
  const { refreshWardrobe } = useAuth();
  const editingItem = route.params?.editingItem;

  const [itemName, setItemName] = useState(editingItem?.name || '');
  const [category, setCategory] = useState(editingItem?.category || '');
  const [color, setColor] = useState(editingItem?.color || '');
  const [occasion, setOccasion] = useState(editingItem?.occasion || '');
  const [season, setSeason] = useState(editingItem?.season || '');
  const [material, setMaterial] = useState(editingItem?.fabric || '');
  const [pattern, setPattern] = useState(editingItem?.pattern || '');
  const [sleeve, setSleeve] = useState(editingItem?.sleeve || '');
  const [fit, setFit] = useState(editingItem?.fit || '');
  const [brand, setBrand] = useState(editingItem?.brand || '');
  const [notes, setNotes] = useState(editingItem?.notes || '');
  const [imageUri, setImageUri] = useState<string | null>(editingItem?.image || null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loadingPhase, setLoadingPhase] = useState('Analyzing Clothing...');
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysisResult | null>(null);

  const checkDuplicates = async (parsed: AIAnalysisResult) => {
    try {
      const wardrobe = await wardrobeService.getWardrobe();
      const duplicate = wardrobe.find(item => {
        const catMatch = item.category?.toLowerCase() === parsed.category?.toLowerCase();
        const colorMatch = item.color?.toLowerCase() === parsed.colors?.[0]?.toLowerCase();
        const fabricMatch = item.fabric?.toLowerCase() === parsed.fabric?.toLowerCase();
        return catMatch && colorMatch && fabricMatch;
      });
      if (duplicate) {
         Alert.alert('Duplicate Detected', 'This item looks similar to one already in your wardrobe.');
      }
    } catch (e) {} // Silent fail on duplicate check
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 5],
      quality: 0.5,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setImageUri(uri);
      
      // AI Flow
      setIsAnalyzing(true);
      setLoadingPhase('Analyzing Clothing...');
      try {
        const interval = setInterval(() => {
          setLoadingPhase(prev => {
             if(prev === 'Analyzing Clothing...') return 'Detecting Colors...';
             if(prev === 'Detecting Colors...') return 'Detecting Fabric...';
             return 'Building Metadata...';
          });
        }, 1200);

        const result = await aiService.analyzeClothingImage(uri);
        clearInterval(interval);
        
        if (result) {
          setAiAnalysis(result);
          // Autofill
          if (result.category && !itemName) setItemName(`${result.colors?.[0] || ''} ${result.category}`.trim());
          if (result.category) setCategory(result.category);
          if (result.colors?.length > 0) setColor(result.colors[0]);
          if (result.style) setOccasion(result.style);
          if (result.fabric) setMaterial(result.fabric);
          if (result.pattern) setPattern(result.pattern);
          if (result.sleeve) setSleeve(result.sleeve);
          if (result.fit) setFit(result.fit);
          if (result.brand) setBrand(result.brand);

          // Check duplicates
          await checkDuplicates(result);
        }
      } catch (error: any) {
         Alert.alert('AI Analysis Failed', error.message || 'Could not auto-fill details.');
      } finally {
         setIsAnalyzing(false);
      }
    }
  };

  const handleSave = async () => {
    if (!itemName || !category || !color) {
      Alert.alert('Validation Error', 'Please provide an item name, category, and color.');
      return;
    }
    setIsSubmitting(true);
    try {
      const payload = {
        name: itemName,
        category,
        color,
        occasion,
        season,
        fabric: material,
        pattern,
        sleeve,
        fit,
        brand,
        notes,
        image: imageUri,
      };

      if (editingItem) {
        await wardrobeService.updateClothing(editingItem._id, payload);
        Alert.alert('Success', 'Item updated successfully!');
      } else {
        await wardrobeService.addClothing(payload);
        Alert.alert('Success', 'Item added to wardrobe!');
      }
      
      await refreshWardrobe();
      navigation.goBack();
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to add item');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScreenContainer style={styles.container}>
      <AppHeader
        showBack={true}
        showLogo={true}
        showNotification={true}
        hasNotificationDot={true}
        onBackPress={() => navigation.goBack()}
      />

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Title Section */}
          <SectionHeader 
            title={editingItem ? "Edit Wardrobe Item" : "Add New Wardrobe Item"} 
            subtitle={editingItem ? "Update details for this item" : "Upload a photo and add details to your item"}
          />

          {/* Upload Card */}
          <TouchableOpacity style={styles.uploadCard} activeOpacity={0.7} onPress={pickImage}>
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={{ width: '100%', height: 200, borderRadius: 16 }} resizeMode="cover" />
            ) : (
              <View style={styles.uploadDashedBorder}>
                <View style={styles.uploadIconCircle}>
                   <MaterialCommunityIcons name="hanger" size={32} color="#8B5CF6" />
                   <View style={styles.plusIconBadge}>
                      <MaterialCommunityIcons name="plus" size={14} color="white" />
                   </View>
                </View>
                <Text style={styles.uploadTitle}>Tap to upload</Text>
                <Text style={styles.uploadSubtitle}>or drag and drop image here</Text>
                <Text style={styles.uploadLimit}>JPG, PNG up to 10MB</Text>
              </View>
            )}
          </TouchableOpacity>

          {/* AI Loader */}
          {isAnalyzing && (
            <View style={{ marginVertical: 20, padding: 24, backgroundColor: '#F3F4F6', borderRadius: 16, alignItems: 'center' }}>
               <ActivityIndicator size="large" color="#8B5CF6" />
               <Text style={{ marginTop: 12, fontSize: 16, fontWeight: '700', color: '#8B5CF6' }}>{loadingPhase}</Text>
            </View>
          )}

          {/* AI Review Card */}
          {aiAnalysis && !isAnalyzing && (
            <View style={{ marginVertical: 20, padding: 20, backgroundColor: '#F5F3FF', borderRadius: 16, borderWidth: 1, borderColor: '#DDD6FE' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                <MaterialCommunityIcons name="star-four-points" size={24} color="#8B5CF6" />
                <Text style={{ fontSize: 16, fontWeight: '800', color: '#1F2937', marginLeft: 8 }}>AI Detected Details</Text>
                <View style={{ marginLeft: 'auto', backgroundColor: '#8B5CF6', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 }}>
                   <Text style={{ fontSize: 10, color: 'white', fontWeight: 'bold' }}>{Math.round(aiAnalysis.confidence * 100)}% Match</Text>
                </View>
              </View>
              <Text style={{ fontSize: 14, color: '#4B5563', marginBottom: 12 }}>{aiAnalysis.description || 'This item matches several categories in your wardrobe.'}</Text>
              
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {aiAnalysis.category && (
                  <View style={{ backgroundColor: 'white', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: '#E5E7EB' }}>
                    <Text style={{ fontSize: 12, color: '#4B5563', fontWeight: '600' }}>{aiAnalysis.category}</Text>
                  </View>
                )}
                {aiAnalysis.colors?.[0] && (
                  <View style={{ backgroundColor: 'white', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: '#E5E7EB' }}>
                    <Text style={{ fontSize: 12, color: '#4B5563', fontWeight: '600' }}>{aiAnalysis.colors[0]}</Text>
                  </View>
                )}
                {aiAnalysis.fabric && (
                  <View style={{ backgroundColor: 'white', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: '#E5E7EB' }}>
                    <Text style={{ fontSize: 12, color: '#4B5563', fontWeight: '600' }}>{aiAnalysis.fabric}</Text>
                  </View>
                )}
              </View>
            </View>
          )}

          {/* Form Card */}
          <View style={styles.formCard}>
            <InputField 
              label="Item Name" 
              placeholder="Enter item name" 
              value={itemName} 
              onChangeText={setItemName} 
            />

            <DropdownField label="Category" placeholder="e.g. Tops, Bottoms" value={category} onChangeText={setCategory} />

            <View style={styles.row}>
              <DropdownField label="Color" placeholder="e.g. Blue" halfWidth value={color} onChangeText={setColor} />
              <DropdownField label="Occasion" placeholder="Select occasion" halfWidth value={occasion} onChangeText={setOccasion} />
            </View>

            <View style={styles.row}>
              <DropdownField label="Season" placeholder="Select season" halfWidth value={season} onChangeText={setSeason} />
              <DropdownField label="Material" placeholder="Select material" halfWidth value={material} onChangeText={setMaterial} />
            </View>

            <View style={styles.row}>
              <DropdownField label="Pattern" placeholder="Select pattern" halfWidth value={pattern} onChangeText={setPattern} />
              <DropdownField label="Sleeve Length" placeholder="Select sleeve length" halfWidth value={sleeve} onChangeText={setSleeve} />
            </View>

            <View style={styles.row}>
              <DropdownField label="Fit" placeholder="Select fit" halfWidth value={fit} onChangeText={setFit} />
              <View style={[styles.inputWrapper, { width: '48%' }]}>
                <Text style={styles.inputLabel}>Brand (optional)</Text>
                <TextInput 
                  style={styles.input} 
                  placeholder="Enter brand name" 
                  placeholderTextColor="#9CA3AF"
                  value={brand}
                  onChangeText={setBrand}
                />
              </View>
            </View>

            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>Notes</Text>
              <TextInput 
                style={[styles.input, styles.textArea]} 
                placeholder="Add any notes about this item" 
                placeholderTextColor="#9CA3AF"
                multiline
                numberOfLines={4}
                value={notes}
                onChangeText={setNotes}
              />
            </View>
          </View>
          
          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity activeOpacity={0.8} onPress={handleSave} disabled={isSubmitting}>
              <LinearGradient
                colors={['#8B5CF6', '#D946EF']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.primaryButton, isSubmitting && { opacity: 0.7 }]}
              >
                {isSubmitting ? (
                   <ActivityIndicator color="white" />
                ) : (
                   <Text style={styles.primaryButtonText}>Save to Wardrobe</Text>
                )}
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation.goBack()}>
              <Text style={styles.secondaryButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>

          <View style={{ height: 120 }} />
        </ScrollView>
      </KeyboardAvoidingView>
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
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  notificationBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-end',
    position: 'relative',
  },
  dot: {
    position: 'absolute',
    top: 8,
    right: 2,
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
  sectionHeader: {
    marginBottom: 24,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1F2937',
  },
  aiBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3E8FF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E9D5FF',
  },
  aiBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#8B5CF6',
    marginLeft: 4,
  },
  pageSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  uploadCard: {
    backgroundColor: '#F5F3FF',
    borderRadius: CARD_RADIUS,
    height: 200,
    marginBottom: 24,
    overflow: 'hidden',
  },
  uploadDashedBorder: {
    flex: 1,
    margin: 1,
    borderRadius: CARD_RADIUS - 1,
    borderWidth: 1,
    borderColor: '#8B5CF6',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#EDE9FE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    position: 'relative',
  },
  plusIconBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#8B5CF6',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#F5F3FF',
  },
  uploadTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  uploadSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  uploadLimit: {
    fontSize: 10,
    fontWeight: '600',
    color: '#9CA3AF',
  },
  formCard: {
    backgroundColor: 'white',
    borderRadius: CARD_RADIUS,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 3,
  },
  inputWrapper: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    height: INPUT_HEIGHT,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#1F2937',
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  dropdown: {
    height: INPUT_HEIGHT,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  dropdownText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  inlineActionInput: {
    flexDirection: 'row',
    height: INPUT_HEIGHT,
  },
  flexInput: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#1F2937',
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  addButton: {
    backgroundColor: 'white',
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
    paddingHorizontal: 20,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#8B5CF6',
    borderLeftWidth: 0,
  },
  addButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#8B5CF6',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  colorIndicator: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#C4B5FD',
  },
  textArea: {
    height: 100,
    paddingTop: 14,
    textAlignVertical: 'top',
  },
  buttonContainer: {
    gap: 12,
  },
  primaryButton: {
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: 'white',
  },
  secondaryButton: {
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4B5563',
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
  activeIndicator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#8B5CF6',
    marginTop: 4,
  },
});
