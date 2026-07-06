import React, { useState } from 'react';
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
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import ScreenContainer from '../../components/ScreenContainer';
import AppHeader from '../../components/AppHeader';
import { useAuth } from '../../context/AuthContext';

const { width } = Dimensions.get('window');
const SCREEN_PADDING = 24;
const CARD_RADIUS = 24;

// --- Reusable Components ---

const SettingsSection = ({ title, icon, children }: { title: string; icon: any; children: React.ReactNode }) => (
  <View style={styles.sectionCard}>
    <View style={styles.sectionHeader}>
      <View style={styles.sectionTitleRow}>
        <MaterialCommunityIcons name={icon} size={20} color="#8B5CF6" />
        <Text style={styles.sectionTitle}>{title.toUpperCase()}</Text>
      </View>
      <TouchableOpacity>
        <MaterialCommunityIcons name="chevron-right" size={24} color="#9CA3AF" />
      </TouchableOpacity>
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
  showDivider = true 
}: { 
  icon?: any; 
  title: string; 
  subtitle?: string; 
  rightElement?: React.ReactNode;
  showDivider?: boolean;
}) => (
  <View style={[styles.settingRow, !showDivider && { borderBottomWidth: 0 }]}>
    <View style={styles.rowLeft}>
      {icon && <MaterialCommunityIcons name={icon} size={22} color="#8B5CF6" style={styles.rowIcon} />}
      <View style={styles.rowTextContainer}>
        <Text style={styles.rowTitle}>{title}</Text>
        {subtitle && <Text style={styles.rowSubtitle}>{subtitle}</Text>}
      </View>
    </View>
    {rightElement}
  </View>
);

const DropdownField = ({ label, value }: { label: string; value: string }) => (
  <View style={styles.dropdownWrapper}>
    <View style={styles.dropdownLabelContainer}>
       <Text style={styles.dropdownLabel}>{label}</Text>
       <Text style={styles.dropdownSublabel}>Choose your preferred {label.toLowerCase()}</Text>
    </View>
    <TouchableOpacity style={styles.dropdown}>
      <Text style={styles.dropdownText}>{value}</Text>
      <MaterialCommunityIcons name="chevron-down" size={20} color="#8B5CF6" />
    </TouchableOpacity>
  </View>
);

// --- Main Screen ---

export default function SettingsScreen({ navigation }: any) {
  const { logout } = useAuth();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const handleLogout = async () => {
    await logout();
    navigation.replace('Welcome');
  };
  const [accentColor, setAccentColor] = useState('#8B5CF6');
  const [notifications, setNotifications] = useState({
    outfits: true,
    weather: true,
    planner: true,
  });

  const colors = [
    { id: 'purple', hex: '#8B5CF6' },
    { id: 'pink', hex: '#EC4899' },
    { id: 'orange', hex: '#F97316' },
    { id: 'blue', hex: '#3B82F6' },
    { id: 'green', hex: '#10B981' },
  ];

  return (
    <ScreenContainer style={styles.container}>
      <AppHeader
        showBack={true}
        showLogo={true}
        showNotification={true}
        hasNotificationDot={true}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Page Title */}
        <View style={styles.titleSection}>
          <Text style={styles.pageTitle}>Settings</Text>
          <Text style={styles.pageSubtitle}>Customize your app experience</Text>
        </View>

        {/* 1. APPEARANCE */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <MaterialCommunityIcons name="palette-outline" size={20} color="#8B5CF6" />
              <Text style={styles.sectionTitle}>APPEARANCE</Text>
            </View>
            <TouchableOpacity>
              <MaterialCommunityIcons name="chevron-right" size={24} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.sectionContent}>
            {/* Theme Selector */}
            <View style={styles.appearanceRow}>
              <View>
                <Text style={styles.rowTitle}>Theme</Text>
                <Text style={styles.rowSubtitle}>Choose your preferred theme</Text>
              </View>
              <View style={styles.themeToggleContainer}>
                <TouchableOpacity 
                  style={[styles.themeBtn, theme === 'light' && styles.themeBtnActive]}
                  onPress={() => setTheme('light')}
                >
                  <MaterialCommunityIcons name="weather-sunny" size={18} color={theme === 'light' ? 'white' : '#8B5CF6'} />
                  <Text style={[styles.themeText, theme === 'light' && styles.themeTextActive]}>Light</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.themeBtn, theme === 'dark' && styles.themeBtnActive]}
                  onPress={() => setTheme('dark')}
                >
                  <MaterialCommunityIcons name="weather-night" size={18} color={theme === 'dark' ? 'white' : '#8B5CF6'} />
                  <Text style={[styles.themeText, theme === 'dark' && styles.themeTextActive]}>Dark</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Accent Color */}
            <View style={[styles.appearanceRow, { marginTop: 20 }]}>
              <View>
                <Text style={styles.rowTitle}>Accent Color</Text>
                <Text style={styles.rowSubtitle}>Choose your favorite color</Text>
              </View>
              <View style={styles.colorGrid}>
                {colors.map((color) => (
                  <TouchableOpacity 
                    key={color.id}
                    onPress={() => setAccentColor(color.hex)}
                    style={[
                      styles.colorCircle, 
                      { backgroundColor: color.hex },
                      accentColor === color.hex && styles.colorCircleSelected
                    ]}
                  />
                ))}
              </View>
            </View>
          </View>
        </View>

        {/* 2. NOTIFICATIONS */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <MaterialCommunityIcons name="bell-outline" size={20} color="#8B5CF6" />
              <Text style={styles.sectionTitle}>NOTIFICATIONS</Text>
            </View>
            <TouchableOpacity>
              <MaterialCommunityIcons name="chevron-right" size={24} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.sectionContent}>
            <SettingRow 
              title="Outfit Reminders" 
              subtitle="Get reminded to plan your outfits"
              rightElement={
                <Switch 
                  value={notifications.outfits} 
                  onValueChange={(val) => setNotifications({...notifications, outfits: val})}
                  trackColor={{ false: '#E5E7EB', true: '#8B5CF6' }}
                  thumbColor="white"
                />
              }
            />
            <SettingRow 
              title="Weather Alerts" 
              subtitle="Receive alerts for sudden weather changes"
              rightElement={
                <Switch 
                  value={notifications.weather} 
                  onValueChange={(val) => setNotifications({...notifications, weather: val})}
                  trackColor={{ false: '#E5E7EB', true: '#8B5CF6' }}
                  thumbColor="white"
                />
              }
            />
            <SettingRow 
              title="Weekly Planner Notifications" 
              subtitle="Remind me to plan my weekly outfits"
              showDivider={false}
              rightElement={
                <Switch 
                  value={notifications.planner} 
                  onValueChange={(val) => setNotifications({...notifications, planner: val})}
                  trackColor={{ false: '#E5E7EB', true: '#8B5CF6' }}
                  thumbColor="white"
                />
              }
            />
          </View>
        </View>

        {/* 3. PREFERENCES */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <MaterialCommunityIcons name="tune-variant" size={20} color="#8B5CF6" />
              <Text style={styles.sectionTitle}>PREFERENCES</Text>
            </View>
            <TouchableOpacity>
              <MaterialCommunityIcons name="chevron-right" size={24} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.sectionContent}>
            <DropdownField label="Default Units" value="Metric (kg, cm)" />
            <DropdownField label="Language" value="English" />
            <DropdownField label="Default Occasion" value="Casual" />
          </View>
        </View>

        {/* 4. PRIVACY & SECURITY */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <MaterialCommunityIcons name="shield-check-outline" size={20} color="#8B5CF6" />
              <Text style={styles.sectionTitle}>PRIVACY & SECURITY</Text>
            </View>
          </View>
          
          <View style={styles.sectionContent}>
            <TouchableOpacity>
              <SettingRow 
                title="Data Usage Preferences" 
                subtitle="Manage how your data is used"
                rightElement={<MaterialCommunityIcons name="chevron-right" size={20} color="#9CA3AF" />}
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <SettingRow 
                title="Account Privacy" 
                subtitle="Control who can see your profile and wardrobe"
                rightElement={<MaterialCommunityIcons name="chevron-right" size={20} color="#9CA3AF" />}
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <SettingRow 
                title="Change Password" 
                subtitle="Update your account password"
                showDivider={false}
                rightElement={<MaterialCommunityIcons name="chevron-right" size={20} color="#9CA3AF" />}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* 5. ABOUT */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <MaterialCommunityIcons name="information-outline" size={20} color="#8B5CF6" />
              <Text style={styles.sectionTitle}>ABOUT</Text>
            </View>
          </View>
          
          <View style={styles.sectionContent}>
            <TouchableOpacity style={styles.aboutRow}>
              <View>
                <Text style={styles.rowTitle}>About AuraFit AI</Text>
                <Text style={styles.rowSubtitle}>Learn more about our mission and app</Text>
              </View>
              <View style={styles.aboutRight}>
                <Text style={styles.versionText}>v 2.1.0</Text>
                <MaterialCommunityIcons name="chevron-right" size={20} color="#9CA3AF" />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* LOGOUT BUTTON */}
        <TouchableOpacity style={styles.logoutBtn} activeOpacity={0.8} onPress={handleLogout}>
          <LinearGradient
            colors={['#8B5CF6', '#D946EF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradientBtn}
          >
            <MaterialCommunityIcons name="logout" size={20} color="white" />
            <Text style={styles.logoutText}>Log Out</Text>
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
    marginRight: 10,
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
    fontSize: 9,
    fontWeight: '700',
    color: '#6B7280',
    letterSpacing: 1.5,
    marginTop: -2,
  },
  headerIcon: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  dot: {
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
  scrollContent: {
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: 10,
  },
  titleSection: {
    marginBottom: 24,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1F2937',
  },
  pageSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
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
    fontSize: 12,
    fontWeight: '800',
    color: '#8B5CF6',
    letterSpacing: 1,
  },
  sectionContent: {
    gap: 2,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  rowIcon: {
    marginRight: 16,
  },
  rowTextContainer: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#374151',
  },
  rowSubtitle: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
    lineHeight: 14,
  },
  appearanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  themeToggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 4,
  },
  themeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    gap: 6,
  },
  themeBtnActive: {
    backgroundColor: '#8B5CF6',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  themeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B5CF6',
  },
  themeTextActive: {
    color: 'white',
  },
  colorGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  colorCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
  colorCircleSelected: {
    borderWidth: 3,
    borderColor: '#E5E7EB',
  },
  dropdownWrapper: {
    marginBottom: 20,
  },
  dropdownLabelContainer: {
    marginBottom: 10,
  },
  dropdownLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
  },
  dropdownSublabel: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
  },
  dropdown: {
    height: 54,
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  dropdownText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  aboutRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  versionText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#9CA3AF',
  },
  logoutBtn: {
    marginTop: 10,
    borderRadius: 18,
    overflow: 'hidden',
  },
  gradientBtn: {
    height: 60,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '800',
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
