import React, { useState, useEffect } from 'react';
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
  Animated,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import ScreenContainer from '../../components/ScreenContainer';
import AppHeader from '../../components/AppHeader';

const { width } = Dimensions.get('window');
const SCREEN_PADDING = 20;
const CARD_RADIUS = 24;

// --- Components ---

const AnalysisStepper = ({ currentStep }: { currentStep: number }) => {
  const steps = [
    { id: 1, label: 'Upload', icon: 'upload' },
    { id: 2, label: 'AI Analyze', icon: 'star-four-points' },
    { id: 3, label: 'Review', icon: 'pencil' },
    { id: 4, label: 'Save', icon: 'check' },
  ];

  return (
    <View style={styles.stepperContainer}>
      {steps.map((step, index) => (
        <React.Fragment key={step.id}>
          <View style={styles.stepWrapper}>
            <View 
              style={[
                styles.stepCircle, 
                currentStep >= step.id ? styles.stepCircleActive : styles.stepCircleInactive,
                currentStep === step.id && styles.stepCircleCurrent
              ]}
            >
              {currentStep > step.id ? (
                <MaterialCommunityIcons name="check" size={16} color="white" />
              ) : (
                <MaterialCommunityIcons 
                  name={step.icon as any} 
                  size={16} 
                  color={currentStep >= step.id ? 'white' : '#9CA3AF'} 
                />
              )}
            </View>
            <Text style={[styles.stepLabel, currentStep >= step.id && styles.stepLabelActive]}>
              {step.label}
            </Text>
          </View>
          {index < steps.length - 1 && (
            <View style={[styles.stepLine, currentStep > step.id && styles.stepLineActive]} />
          )}
        </React.Fragment>
      ))}
    </View>
  );
};

const AnalysisProgressCard = () => {
  const tasks = [
    { label: 'Detecting category', status: 'completed' },
    { label: 'Analyzing colors', status: 'completed' },
    { label: 'Checking fabric & pattern', status: 'completed' },
    { label: 'Reading details', status: 'completed' },
    { label: 'Finalizing results', status: 'loading' },
  ];

  return (
    <View style={styles.sectionCard}>
      <View style={styles.analysisRow}>
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1591010319113-722880947703?auto=format&fit=crop&q=80&w=400' }} 
          style={styles.analysisImage}
        />
        <View style={styles.analysisTasks}>
          <Text style={styles.analysisTitle}>Analyzing your item...</Text>
          {tasks.map((task, idx) => (
            <View key={idx} style={styles.taskItem}>
              <View style={[styles.taskIconBg, task.status === 'completed' && styles.taskIconBgActive]}>
                {task.status === 'completed' ? (
                  <MaterialCommunityIcons name="check-circle" size={16} color="#8B5CF6" />
                ) : (
                  <MaterialCommunityIcons name="dots-horizontal" size={16} color="#D946EF" />
                )}
              </View>
              <Text style={[styles.taskLabel, task.status === 'loading' && styles.taskLabelLoading]}>
                {task.label}
              </Text>
              {task.status === 'completed' && (
                <MaterialCommunityIcons name="check-circle" size={16} color="#8B5CF6" />
              )}
              {task.status === 'loading' && (
                <View style={styles.loadingDots}>
                   <View style={styles.dot} /><View style={styles.dot} /><View style={styles.dot} />
                </View>
              )}
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const ConfidenceCard = () => (
  <View style={styles.confidenceCard}>
    <View style={styles.confidenceLeft}>
      <View style={styles.robotIconBg}>
        <MaterialCommunityIcons name="robot-outline" size={24} color="#8B5CF6" />
      </View>
      <View style={styles.confidenceInfo}>
        <View style={styles.confidenceHeader}>
          <Text style={styles.confidenceLabel}>AI Confidence Score</Text>
          <MaterialCommunityIcons name="information-outline" size={12} color="#9CA3AF" style={{ marginLeft: 4 }} />
        </View>
        <View style={styles.progressBarBg}>
          <LinearGradient
            colors={['#8B5CF6', '#D946EF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.progressBarFill, { width: '92%' }]}
          />
        </View>
      </View>
    </View>
    <View style={styles.confidenceBadge}>
       <Text style={styles.confidenceValue}>92%</Text>
       <Text style={styles.matchBadgeText}>High Match ✨</Text>
    </View>
  </View>
);

const FormField = ({ label, value, icon, halfWidth = true }: any) => (
  <View style={[styles.fieldWrapper, halfWidth && { width: '48%' }]}>
    <View style={styles.fieldLabelRow}>
      <MaterialCommunityIcons name={icon} size={14} color="#8B5CF6" />
      <Text style={styles.fieldLabel}>{label}</Text>
    </View>
    <TouchableOpacity style={styles.dropdown}>
      <Text style={styles.dropdownValue}>{value}</Text>
      <MaterialCommunityIcons name="chevron-down" size={16} color="#9CA3AF" />
    </TouchableOpacity>
  </View>
);

// --- Main Screen ---

export default function AIReviewScreen({ navigation }: any) {
  return (
    <ScreenContainer style={styles.container}>
      <AppHeader
        showBack={true}
        showLogo={true}
        showMore={true}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Stepper */}
        <AnalysisStepper currentStep={2} />

        {/* Analysis Progress */}
        <AnalysisProgressCard />

        {/* Confidence Card */}
        <ConfidenceCard />

        {/* Details Form */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View>
              <View style={styles.sectionTitleRow}>
                <MaterialCommunityIcons name="star-four-points" size={18} color="#8B5CF6" />
                <Text style={styles.sectionTitle}>AI Detected Details</Text>
              </View>
              <Text style={styles.sectionSubtitle}>Review and edit the details before saving</Text>
            </View>
            <TouchableOpacity style={styles.autoFillBtn}>
              <MaterialCommunityIcons name="cached" size={14} color="#8B5CF6" />
              <Text style={styles.autoFillText}>Auto Fill Again</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.formGrid}>
            <FormField label="Category" value="Dresses" icon="tshirt-crew-outline" />
            <FormField label="Sub Category" value="Floral Dress" icon="tag-outline" />
            
            <View style={[styles.fieldWrapper, { width: '48%' }]}>
              <View style={styles.fieldLabelRow}>
                <MaterialCommunityIcons name="palette-outline" size={14} color="#8B5CF6" />
                <Text style={styles.fieldLabel}>Primary Colors</Text>
              </View>
              <View style={styles.colorRow}>
                <View style={[styles.colorChip, { backgroundColor: '#FFC1C1' }]} />
                <View style={[styles.colorChip, { backgroundColor: '#FDE68A' }]} />
                <View style={[styles.colorChip, { backgroundColor: '#65A30D' }]} />
                <TouchableOpacity style={styles.addColorBtn}>
                   <MaterialCommunityIcons name="plus" size={12} color="#9CA3AF" />
                </TouchableOpacity>
              </View>
            </View>
            <FormField label="Pattern" value="Floral Print" icon="texture" />
            
            <FormField label="Fabric" value="Cotton" icon="tshirt-crew" />
            <FormField label="Sleeve Length" value="Puff Sleeve" icon="slat-menu" />
            
            <FormField label="Neck Type" value="V Neck" icon="format-vertical-align-top" />
            <FormField label="Fit" value="Regular Fit" icon="human-female" />
            
            <FormField label="Length" value="Midi" icon="ruler" />
            <FormField label="Style" value="Casual / Everyday" icon="star-outline" />
            
            <FormField label="Brand" value="Zara" icon="tag-outline" />
            <FormField label="Best Season" value="Spring, Summer" icon="weather-sunny" />
          </View>

          <View style={[styles.fieldWrapper, { width: '100%', marginTop: 10 }]}>
            <View style={styles.fieldLabelRow}>
              <MaterialCommunityIcons name="note-text-outline" size={14} color="#8B5CF6" />
              <Text style={styles.fieldLabel}>Description</Text>
            </View>
            <View style={styles.textAreaContainer}>
              <TextInput 
                style={styles.textArea}
                multiline
                placeholder="Item description..."
                value="Light pink floral midi dress with puff sleeves and v-neck. Perfect for casual outings and summer days."
              />
              <MaterialCommunityIcons name="pencil-outline" size={14} color="#9CA3AF" style={styles.textAreaIcon} />
            </View>
          </View>
          
          <View style={styles.infoBanner}>
            <MaterialCommunityIcons name="lightbulb-outline" size={16} color="#F59E0B" />
            <Text style={styles.infoBannerText}>
              You can edit any field above. AI learns from your feedback!
            </Text>
            <MaterialCommunityIcons name="heart" size={12} color="#EC4899" style={{ marginLeft: 'auto' }} />
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.9} style={styles.saveBtnWrapper} onPress={() => navigation.navigate('AILoading')}>
            <LinearGradient
              colors={['#8B5CF6', '#D946EF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.saveBtn}
            >
              <MaterialCommunityIcons name="check" size={18} color="white" />
              <Text style={styles.saveBtnText}>Save to Wardrobe</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        <View style={{ height: 100 }} />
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
  logo: {
    width: 32,
    height: 32,
    marginRight: 10,
  },
  brandName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1F2937',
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
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: 10,
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
    paddingHorizontal: 10,
  },
  stepWrapper: {
    alignItems: 'center',
  },
  stepCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  stepCircleActive: {
    backgroundColor: '#8B5CF6',
  },
  stepCircleInactive: {
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  stepCircleCurrent: {
    backgroundColor: '#8B5CF6',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  stepLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#9CA3AF',
  },
  stepLabelActive: {
    color: '#8B5CF6',
  },
  stepLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 10,
    marginTop: -18,
  },
  stepLineActive: {
    backgroundColor: '#8B5CF6',
  },
  sectionCard: {
    backgroundColor: 'white',
    borderRadius: CARD_RADIUS,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 3,
  },
  analysisRow: {
    flexDirection: 'row',
  },
  analysisImage: {
    width: 120,
    height: 160,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
  },
  analysisTasks: {
    flex: 1,
    marginLeft: 16,
  },
  analysisTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#8B5CF6',
    marginBottom: 12,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  taskIconBg: {
    width: 24,
    height: 24,
    borderRadius: 6,
    backgroundColor: '#F5F3FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  taskIconBgActive: {
    backgroundColor: '#EEF2FF',
  },
  taskLabel: {
    fontSize: 12,
    color: '#4B5563',
    fontWeight: '600',
    flex: 1,
  },
  taskLabelLoading: {
    color: '#1F2937',
    fontWeight: '700',
  },
  loadingDots: {
    flexDirection: 'row',
    gap: 2,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D946EF',
  },
  confidenceCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  confidenceLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  robotIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F5F3FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  confidenceInfo: {
    flex: 1,
    marginRight: 16,
  },
  confidenceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  confidenceLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#374151',
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#F3F4F6',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  confidenceBadge: {
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  confidenceValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1F2937',
  },
  matchBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#8B5CF6',
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1F2937',
  },
  sectionSubtitle: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
  },
  autoFillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F3FF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    gap: 4,
  },
  autoFillText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#8B5CF6',
  },
  formGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  fieldWrapper: {
    marginBottom: 16,
  },
  fieldLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 6,
  },
  fieldLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#9CA3AF',
  },
  dropdown: {
    height: 48,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  dropdownValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F2937',
  },
  colorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  colorChip: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  addColorBtn: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textAreaContainer: {
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    padding: 12,
    minHeight: 100,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    position: 'relative',
  },
  textArea: {
    fontSize: 13,
    color: '#4B5563',
    lineHeight: 18,
    textAlignVertical: 'top',
    paddingRight: 20,
  },
  textAreaIcon: {
    position: 'absolute',
    bottom: 12,
    right: 12,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    padding: 12,
    borderRadius: 12,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#FEF3C7',
  },
  infoBannerText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#92400E',
    marginLeft: 8,
    flex: 1,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 10,
  },
  cancelBtn: {
    flex: 1,
    height: 56,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#4B5563',
  },
  saveBtnWrapper: {
    flex: 2,
  },
  saveBtn: {
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  saveBtnText: {
    fontSize: 15,
    fontWeight: '800',
    color: 'white',
  },
});
