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
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import ScreenContainer from '../../components/ScreenContainer';
import AppHeader from '../../components/AppHeader';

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

const DropdownField = ({ label, placeholder, halfWidth = false }: any) => (
  <View style={[styles.inputWrapper, halfWidth && { width: '48%' }]}>
    <Text style={styles.inputLabel}>{label}</Text>
    <TouchableOpacity style={styles.dropdown}>
      <Text style={styles.dropdownText}>{placeholder}</Text>
      <MaterialCommunityIcons name="chevron-down" size={20} color="#9CA3AF" />
    </TouchableOpacity>
  </View>
);

export default function AddClothingScreen({ navigation }: any) {
  const [itemName, setItemName] = useState('');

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
            title="Add New Wardrobe Item" 
            subtitle="Upload a photo and add details to your item"
          />

          {/* Upload Card */}
          <TouchableOpacity style={styles.uploadCard} activeOpacity={0.7}>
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
          </TouchableOpacity>

          {/* Form Card */}
          <View style={styles.formCard}>
            <InputField 
              label="Item Name" 
              placeholder="Enter item name" 
              value={itemName} 
              onChangeText={setItemName} 
            />

            <DropdownField label="Category" placeholder="Select category" />

            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>Add to Category (optional)</Text>
              <View style={styles.inlineActionInput}>
                <TextInput 
                  style={styles.flexInput} 
                  placeholder="e.g. White Shirts, Ethnic Wear"
                  placeholderTextColor="#9CA3AF"
                />
                <TouchableOpacity style={styles.addButton}>
                  <Text style={styles.addButtonText}>Add</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.row}>
              <View style={[styles.inputWrapper, { width: '48%' }]}>
                <Text style={styles.inputLabel}>Color</Text>
                <TouchableOpacity style={styles.dropdown}>
                  <Text style={styles.dropdownText}>Select color</Text>
                  <View style={styles.colorIndicator} />
                </TouchableOpacity>
              </View>
              <DropdownField label="Occasion" placeholder="Select occasion" halfWidth />
            </View>

            <View style={styles.row}>
              <DropdownField label="Season" placeholder="Select season" halfWidth />
              <DropdownField label="Material" placeholder="Select material" halfWidth />
            </View>

            <View style={styles.row}>
              <DropdownField label="Pattern" placeholder="Select pattern" halfWidth />
              <DropdownField label="Sleeve Length" placeholder="Select sleeve length" halfWidth />
            </View>

            <View style={styles.row}>
              <DropdownField label="Fit" placeholder="Select fit" halfWidth />
              <View style={[styles.inputWrapper, { width: '48%' }]}>
                <Text style={styles.inputLabel}>Brand (optional)</Text>
                <TextInput 
                  style={styles.input} 
                  placeholder="Enter brand name" 
                  placeholderTextColor="#9CA3AF"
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
              />
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('AIReview')}>
              <LinearGradient
                colors={['#8B5CF6', '#D946EF']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.primaryButton}
              >
                <Text style={styles.primaryButtonText}>Save Item</Text>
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
