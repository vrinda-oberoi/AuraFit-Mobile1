import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Switch,
  Dimensions,
  Platform,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import ScreenContainer from '../../components/ScreenContainer';
import AppHeader from '../../components/AppHeader';
import { useAuth } from '../../context/AuthContext';
import authService from '../../services/authService';
import storageService from '../../services/storageService';

const { width } = Dimensions.get('window');
const SCREEN_PADDING = 24;

// --- Reusable Components ---
const SettingsSection = ({ title, icon, children }: { title: string; icon: any; children: React.ReactNode }) => (
  <View style={styles.sectionCard}>
    <View style={styles.sectionHeader}>
      <View style={styles.sectionTitleRow}>
        <MaterialCommunityIcons name={icon} size={20} color="#8B5CF6" />
        <Text style={styles.sectionTitle}>{title.toUpperCase()}</Text>
      </View>
    </View>
    <View style={styles.sectionContent}>
      {children}
    </View>
  </View>
);

const SettingRow = ({ 
  icon, 
  title, 
  subtitle, 
  rightElement, 
  showDivider = true,
  onPress
}: { 
  icon?: any; 
  title: string; 
  subtitle?: string; 
  rightElement?: React.ReactNode;
  showDivider?: boolean;
  onPress?: () => void;
}) => (
  <TouchableOpacity activeOpacity={onPress ? 0.7 : 1} onPress={onPress} style={[styles.settingRow, !showDivider && { borderBottomWidth: 0 }]}>
    <View style={styles.rowLeft}>
      {icon && <MaterialCommunityIcons name={icon} size={22} color="#8B5CF6" style={styles.rowIcon} />}
      <View style={styles.rowTextContainer}>
        <Text style={styles.rowTitle}>{title}</Text>
        {subtitle && <Text style={styles.rowSubtitle}>{subtitle}</Text>}
      </View>
    </View>
    {rightElement}
  </TouchableOpacity>
);

const DropdownField = ({ label, value, onPress }: { label: string; value: string; onPress: () => void }) => (
  <TouchableOpacity style={styles.dropdownWrapper} onPress={onPress}>
    <View style={styles.dropdownLabelContainer}>
       <Text style={styles.dropdownLabel}>{label}</Text>
    </View>
    <View style={styles.dropdown}>
      <Text style={styles.dropdownText}>{value}</Text>
      <MaterialCommunityIcons name="chevron-down" size={20} color="#8B5CF6" />
    </View>
  </TouchableOpacity>
);

// --- Main Screen ---
export default function SettingsScreen({ navigation }: any) {
  const { user, logout, fetchProfile } = useAuth();
  
  // App Preferences
  const [prefs, setPrefs] = useState({
    tempUnit: 'Celsius',
    heightUnit: 'cm',
    weightUnit: 'kg',
    theme: 'Light',
    notifications: {
      dailyReminder: true,
      plannerReminder: true,
      weatherAlerts: true,
      aiStyleTips: true
    }
  });

  useEffect(() => {
    storageService.loadPreferences().then(saved => {
      if (saved) setPrefs(saved);
    });
  }, []);

  const updatePref = (key: string, value: any) => {
    const newPrefs = { ...prefs, [key]: value };
    setPrefs(newPrefs);
    storageService.savePreferences(newPrefs);
  };

  const updateNotification = (key: string, value: boolean) => {
    const newPrefs = { ...prefs, notifications: { ...prefs.notifications, [key]: value } };
    setPrefs(newPrefs);
    storageService.savePreferences(newPrefs);
  };

  // Modals state
  const [nameModalVisible, setNameModalVisible] = useState(false);
  const [newName, setNewName] = useState(user?.name || '');

  const [passwordModalVisible, setPasswordModalVisible] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const handleLogout = async () => {
    await logout();
    navigation.replace('Welcome');
  };

  const handleUpdateName = async () => {
    try {
      await authService.updateProfile({ name: newName });
      await fetchProfile();
      Alert.alert('Success', 'Name updated successfully.');
      setNameModalVisible(false);
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const handleChangePassword = async () => {
    try {
      await authService.changePassword(oldPassword, newPassword);
      Alert.alert('Success', 'Password updated successfully.');
      setPasswordModalVisible(false);
      setOldPassword('');
      setNewPassword('');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const handleDeleteAccount = () => {
    Alert.alert('Delete Account', 'Are you sure you want to permanently delete your account? This action cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
          try {
            await authService.deleteAccount();
            await logout();
            navigation.replace('Welcome');
          } catch (error: any) {
            Alert.alert('Error', error.message);
          }
      }}
    ]);
  };

  const handleClearCache = async () => {
    try {
      // Don't clear token, just preferences and user to force refresh
      await storageService.deleteUser();
      await fetchProfile();
      Alert.alert('Success', 'Local cache cleared successfully.');
    } catch (error: any) {
      Alert.alert('Error', 'Failed to clear cache.');
    }
  };

  const cycleTempUnit = () => updatePref('tempUnit', prefs.tempUnit === 'Celsius' ? 'Fahrenheit' : 'Celsius');
  const cycleHeightUnit = () => updatePref('heightUnit', prefs.heightUnit === 'cm' ? 'feet/inches' : 'cm');
  const cycleWeightUnit = () => updatePref('weightUnit', prefs.weightUnit === 'kg' ? 'lbs' : 'kg');
  const cycleTheme = () => updatePref('theme', prefs.theme === 'Light' ? 'Dark' : 'Light');

  return (
    <ScreenContainer style={styles.container}>
      <AppHeader showBack={true} showLogo={true} onBackPress={() => navigation.goBack()} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* User Account */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Image 
              source={{ uri: user?.profileImage || 'https://i.pravatar.cc/150?u=' + user?.email }} 
              style={styles.avatar} 
            />
          </View>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
          <Text style={styles.userDate}>Member since {user?.createdAt ? new Date(user.createdAt).getFullYear() : '2024'}</Text>
          <TouchableOpacity style={styles.editProfileBtn} onPress={() => { setNewName(user?.name || ''); setNameModalVisible(true); }}>
            <Text style={styles.editProfileBtnText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* APP PREFERENCES */}
        <SettingsSection title="App Preferences" icon="tune-variant">
          <DropdownField label="Temperature Unit" value={prefs.tempUnit} onPress={cycleTempUnit} />
          <DropdownField label="Height Unit" value={prefs.heightUnit} onPress={cycleHeightUnit} />
          <DropdownField label="Weight Unit" value={prefs.weightUnit} onPress={cycleWeightUnit} />
          <DropdownField label="Theme" value={prefs.theme} onPress={cycleTheme} />
        </SettingsSection>

        {/* NOTIFICATIONS */}
        <SettingsSection title="Notifications" icon="bell-outline">
          <SettingRow title="Daily Outfit Reminder" rightElement={
            <Switch value={prefs.notifications.dailyReminder} onValueChange={(val) => updateNotification('dailyReminder', val)} trackColor={{ true: '#8B5CF6' }} />
          }/>
          <SettingRow title="Planner Reminder" rightElement={
            <Switch value={prefs.notifications.plannerReminder} onValueChange={(val) => updateNotification('plannerReminder', val)} trackColor={{ true: '#8B5CF6' }} />
          }/>
          <SettingRow title="Weather Alerts" rightElement={
            <Switch value={prefs.notifications.weatherAlerts} onValueChange={(val) => updateNotification('weatherAlerts', val)} trackColor={{ true: '#8B5CF6' }} />
          }/>
          <SettingRow title="AI Style Tips" showDivider={false} rightElement={
            <Switch value={prefs.notifications.aiStyleTips} onValueChange={(val) => updateNotification('aiStyleTips', val)} trackColor={{ true: '#8B5CF6' }} />
          }/>
        </SettingsSection>

        {/* CACHE & PRIVACY */}
        <SettingsSection title="Privacy & Cache" icon="shield-check-outline">
          <SettingRow title="Clear Local Cache" onPress={handleClearCache} rightElement={<MaterialCommunityIcons name="chevron-right" size={20} color="#9CA3AF" />} />
          <SettingRow title="Privacy Policy" onPress={() => Alert.alert('Privacy Policy', 'Available at aurafit.ai/privacy')} rightElement={<MaterialCommunityIcons name="chevron-right" size={20} color="#9CA3AF" />} />
          <SettingRow title="Terms & Conditions" showDivider={false} onPress={() => Alert.alert('Terms', 'Available at aurafit.ai/terms')} rightElement={<MaterialCommunityIcons name="chevron-right" size={20} color="#9CA3AF" />} />
        </SettingsSection>

        {/* SECURITY */}
        <SettingsSection title="Security" icon="lock-outline">
          <SettingRow title="Change Password" onPress={() => setPasswordModalVisible(true)} rightElement={<MaterialCommunityIcons name="chevron-right" size={20} color="#9CA3AF" />} />
          <SettingRow title="Delete Account" showDivider={false} onPress={handleDeleteAccount} rightElement={<MaterialCommunityIcons name="trash-can-outline" size={20} color="#EF4444" />} />
        </SettingsSection>

        {/* ABOUT */}
        <SettingsSection title="About" icon="information-outline">
          <SettingRow title="App Version" rightElement={<Text style={styles.aboutText}>v2.1.0</Text>} />
          <SettingRow title="Backend Status" rightElement={<Text style={[styles.aboutText, {color: '#10B981'}]}>Online</Text>} />
          <SettingRow title="AI Engine" showDivider={false} rightElement={<Text style={styles.aboutText}>Gemini Pro</Text>} />
        </SettingsSection>

        {/* LOGOUT BUTTON */}
        <TouchableOpacity style={styles.logoutBtn} activeOpacity={0.8} onPress={handleLogout}>
          <LinearGradient colors={['#8B5CF6', '#D946EF']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.gradientBtn}>
            <MaterialCommunityIcons name="logout" size={20} color="white" />
            <Text style={styles.logoutText}>Log Out</Text>
          </LinearGradient>
        </TouchableOpacity>
        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Modals */}
      <Modal visible={nameModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Update Name</Text>
            <TextInput style={styles.modalInput} value={newName} onChangeText={setNewName} placeholder="Your Name" autoFocus />
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.modalBtnCancel} onPress={() => setNameModalVisible(false)}>
                <Text style={styles.modalBtnCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalBtnSave} onPress={handleUpdateName}>
                <Text style={styles.modalBtnSaveText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={passwordModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Change Password</Text>
            <TextInput style={styles.modalInput} value={oldPassword} onChangeText={setOldPassword} placeholder="Current Password" secureTextEntry />
            <TextInput style={styles.modalInput} value={newPassword} onChangeText={setNewPassword} placeholder="New Password" secureTextEntry />
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.modalBtnCancel} onPress={() => setPasswordModalVisible(false)}>
                <Text style={styles.modalBtnCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalBtnSave} onPress={handleChangePassword}>
                <Text style={styles.modalBtnSaveText}>Update</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFF' },
  scrollContent: { paddingHorizontal: SCREEN_PADDING, paddingTop: 10 },
  profileSection: { alignItems: 'center', marginBottom: 30 },
  avatarContainer: {
    width: 100, height: 100, borderRadius: 50, backgroundColor: '#E5E7EB', marginBottom: 12,
    borderWidth: 4, borderColor: 'white',
    ...Platform.select({ ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8 }, android: { elevation: 3 } })
  },
  avatar: { width: '100%', height: '100%', borderRadius: 50 },
  userName: { fontSize: 24, fontWeight: '800', color: '#1F2937' },
  userEmail: { fontSize: 14, color: '#6B7280', marginTop: 4 },
  userDate: { fontSize: 12, color: '#9CA3AF', marginTop: 8 },
  editProfileBtn: { marginTop: 16, paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20, backgroundColor: '#F5F3FF' },
  editProfileBtnText: { color: '#8B5CF6', fontWeight: '700', fontSize: 13 },
  
  sectionCard: { backgroundColor: 'white', borderRadius: 24, padding: 20, marginBottom: 20,
    ...Platform.select({ ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.03, shadowRadius: 8 }, android: { elevation: 1 } })
  },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center' },
  sectionTitle: { fontSize: 12, fontWeight: '800', color: '#8B5CF6', marginLeft: 8, letterSpacing: 1 },
  sectionContent: { marginTop: 4 },
  
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  rowLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  rowIcon: { marginRight: 12 },
  rowTextContainer: { flex: 1 },
  rowTitle: { fontSize: 15, fontWeight: '600', color: '#1F2937' },
  rowSubtitle: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  aboutText: { fontSize: 14, fontWeight: '600', color: '#6B7280' },
  
  dropdownWrapper: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  dropdownLabelContainer: { flex: 1 },
  dropdownLabel: { fontSize: 15, fontWeight: '600', color: '#1F2937' },
  dropdown: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F9FAFB', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  dropdownText: { fontSize: 13, fontWeight: '700', color: '#8B5CF6', marginRight: 4 },
  
  logoutBtn: { marginHorizontal: 20, borderRadius: 16, overflow: 'hidden', marginTop: 10 },
  gradientBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16 },
  logoutText: { color: 'white', fontSize: 16, fontWeight: '700', marginLeft: 8 },
  
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalContent: { backgroundColor: 'white', borderRadius: 20, padding: 20, width: '100%',
    ...Platform.select({ ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10 }, android: { elevation: 5 } })
  },
  modalTitle: { fontSize: 18, fontWeight: '800', color: '#1F2937', marginBottom: 16 },
  modalInput: { backgroundColor: '#F3F4F6', borderRadius: 12, padding: 12, fontSize: 16, color: '#1F2937', marginBottom: 20 },
  modalActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12 },
  modalBtnCancel: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10, backgroundColor: '#F3F4F6' },
  modalBtnCancelText: { color: '#6B7280', fontWeight: '700' },
  modalBtnSave: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10, backgroundColor: '#8B5CF6' },
  modalBtnSaveText: { color: 'white', fontWeight: '700' },
});
