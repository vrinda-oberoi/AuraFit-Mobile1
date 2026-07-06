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
  ActivityIndicator,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import ScreenContainer from '../../components/ScreenContainer';
import AppHeader from '../../components/AppHeader';
import { useAuth } from '../../context/AuthContext';

const { width } = Dimensions.get('window');
const SCREEN_PADDING = 20;
const CARD_RADIUS = 24;

// --- Reusable Components ---

const SectionHeader = ({ title, rightElement }: { title: string; rightElement?: React.ReactNode }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {rightElement}
  </View>
);

const ProfileStat = ({ icon, value, label, color, isLoading }: { icon: any; value: string; label: string; color: string; isLoading?: boolean }) => (
  <View style={styles.statCard}>
    <View style={[styles.statIconBg, { backgroundColor: `${color}10` }]}>
      <MaterialCommunityIcons name={icon} size={22} color={color} />
    </View>
    {isLoading ? (
      <View style={{ height: 24, justifyContent: 'center' }}>
         <ActivityIndicator size="small" color={color} />
      </View>
    ) : (
      <Text style={styles.statValue}>{value}</Text>
    )}
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const BodyMeasurementItem = ({ icon, label, value, subValue }: { icon: any; label: string; value: string; subValue?: string }) => (
  <View style={styles.measurementItem}>
    <MaterialCommunityIcons name={icon} size={20} color="#8B5CF6" />
    <View style={styles.measurementTextContainer}>
      <Text style={styles.measurementLabel}>{label}</Text>
      <Text style={styles.measurementValue}>{value}</Text>
      {subValue && <Text style={styles.measurementSubValue}>{subValue}</Text>}
    </View>
  </View>
);

const PreferenceChip = ({ label, icon }: { label: string; icon: any }) => (
  <View style={styles.preferenceChip}>
    <MaterialCommunityIcons name={icon} size={14} color="#8B5CF6" style={{ marginRight: 6 }} />
    <Text style={styles.preferenceText}>{label}</Text>
  </View>
);

const QuickActionCard = ({ icon, label, onPress }: { icon: any; label: string; onPress?: () => void }) => (
  <TouchableOpacity style={styles.quickActionCard} onPress={onPress}>
    <View style={styles.quickActionIconBg}>
      <MaterialCommunityIcons name={icon} size={24} color="#8B5CF6" />
    </View>
    <Text style={styles.quickActionLabel}>{label}</Text>
  </TouchableOpacity>
);

// --- Main Screen ---

export default function ProfileScreen({ navigation }: any) {
  const { user, wardrobe, outfits, planner, isDataLoading } = useAuth();
  
  const totalItems = wardrobe?.length || 0;
  const savedOutfits = outfits?.filter(o => o.favorite)?.length || 0;
  const plannedOutfits = planner?.days?.filter((d: any) => d.outfit)?.length || 0;
  const outfitsGenerated = outfits?.length || 0;

  return (
    <ScreenContainer style={styles.container}>
      <AppHeader
        showLogo={true}
        showNotification={true}
        hasNotificationDot={true}
      />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Title Section */}
        <View style={styles.pageHeader}>
          <View>
            <Text style={styles.pageTitle}>Your Profile</Text>
            <Text style={styles.pageSubtitle}>Manage your personal info and preferences</Text>
          </View>
          <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate('Settings')}>
            <MaterialCommunityIcons name="pencil-outline" size={16} color="#8B5CF6" />
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Profile Info Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200' }} 
              style={styles.avatar} 
            />
            <TouchableOpacity style={styles.cameraBtn}>
              <MaterialCommunityIcons name="camera-outline" size={14} color="#8B5CF6" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user?.name || 'AuraFit User'}</Text>
            <View style={styles.badgeContainer}>
              <LinearGradient
                colors={['#8B5CF6', '#D946EF']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.badge}
              >
                <MaterialCommunityIcons name="star-four-points" size={10} color="white" />
                <Text style={styles.badgeText}>AuraFit Member</Text>
              </LinearGradient>
            </View>
            
            <View style={styles.contactInfo}>
              <View style={styles.infoRow}>
                <MaterialCommunityIcons name="email-outline" size={14} color="#9CA3AF" />
                <Text style={styles.infoText}>{user?.email || 'Not Set'}</Text>
              </View>
              <View style={styles.infoRow}>
                <MaterialCommunityIcons name="map-marker-outline" size={14} color="#9CA3AF" />
                <Text style={styles.infoText}>{user?.location || 'Not Set'}</Text>
              </View>
              <View style={styles.infoRow}>
                <MaterialCommunityIcons name="calendar-outline" size={14} color="#9CA3AF" />
                <Text style={styles.infoText}>{user?.createdAt ? `Joined ${new Date(user.createdAt).toLocaleDateString()}` : 'Joined recently'}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <ProfileStat icon="tshirt-crew-outline" value={totalItems.toString()} label="Total Items" color="#8B5CF6" isLoading={isDataLoading} />
          <ProfileStat icon="heart-outline" value={savedOutfits.toString()} label="Saved Outfits" color="#EC4899" isLoading={isDataLoading} />
          <ProfileStat icon="calendar-check-outline" value={plannedOutfits.toString()} label="Planned Outfits" color="#F59E0B" isLoading={isDataLoading} />
          <ProfileStat icon="star-four-points-outline" value={outfitsGenerated.toString()} label="Outfits Generated" color="#3B82F6" isLoading={isDataLoading} />
        </View>

        {/* Body Measurements Section */}
        <View style={styles.sectionCard}>
          <SectionHeader 
            title="Body Measurements" 
            rightElement={
              <TouchableOpacity onPress={() => navigation.navigate('ProfileSetup')}><Text style={styles.updateText}>Update</Text></TouchableOpacity>
            }
          />
          <View style={styles.measurementsGrid}>
            <BodyMeasurementItem icon="ruler" label="Height" value={user?.height ? `${user.height} cm` : 'Not Set'} />
            <BodyMeasurementItem icon="weight-kilogram" label="Weight" value={user?.weight ? `${user.weight} kg` : 'Not Set'} />
            <BodyMeasurementItem icon="human-female" label="Body Type" value={user?.bodyType || 'Not Set'} />
            <BodyMeasurementItem icon="tape-measure" label="Fit Preference" value="Regular" />
          </View>
        </View>

        {/* Style Preferences Section */}
        <View style={styles.sectionCard}>
          <SectionHeader 
            title="Style Preferences" 
            rightElement={
              <TouchableOpacity><Text style={styles.updateText}>View All</Text></TouchableOpacity>
            }
          />
          <View style={styles.chipsContainer}>
            {user?.stylePreferences && user.stylePreferences.length > 0 ? (
              user.stylePreferences.map((pref, idx) => (
                <PreferenceChip key={idx} label={pref.startsWith('#') ? `Color ${idx + 1}` : pref} icon="star-four-points" />
              ))
            ) : (
              <>
                <PreferenceChip label="Minimal" icon="star-outline" />
                <PreferenceChip label="Trendy" icon="fire" />
                <PreferenceChip label="Casual" icon="tshirt-crew-outline" />
                <PreferenceChip label="Elegant" icon="diamond-outline" />
                <PreferenceChip label="Neutral Colors" icon="palette-outline" />
                <PreferenceChip label="Comfort First" icon="check-circle-outline" />
              </>
            )}
          </View>
        </View>

        {/* Quick Actions Grid */}
        <View style={styles.actionGrid}>
          <QuickActionCard icon="wardrobe-outline" label="My Wardrobe" onPress={() => navigation.navigate('WardrobeTab')} />
          <QuickActionCard icon="history" label="Outfit History" onPress={() => navigation.navigate('OutfitHistory')} />
          <QuickActionCard icon="calendar-month-outline" label="Weekly Planner" onPress={() => navigation.navigate('PlannerTab')} />
          <QuickActionCard icon="cog-outline" label="Settings" onPress={() => navigation.navigate('Settings')} />
        </View>

        {/* Premium Card */}
        <TouchableOpacity activeOpacity={0.9} style={styles.premiumCardContainer}>
          <LinearGradient
            colors={['#F3E8FF', '#FAE8FF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.premiumCard}
          >
            <View style={styles.premiumLeft}>
              <View style={styles.crownIconBg}>
                <MaterialCommunityIcons name="crown" size={24} color="#F59E0B" />
              </View>
              <View>
                <Text style={styles.premiumTitle}>Upgrade to AuraFit Premium</Text>
                <Text style={styles.premiumSubtitle}>Unlock advanced AI recommendations, exclusive styles and more!</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.upgradeBtn}>
              <LinearGradient
                colors={['#8B5CF6', '#D946EF']}
                style={styles.upgradeBtnGradient}
              >
                <Text style={styles.upgradeBtnText}>Upgrade Now</Text>
                <MaterialCommunityIcons name="star-four-points" size={14} color="white" />
              </LinearGradient>
            </TouchableOpacity>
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
    alignItems: 'center',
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
  pageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1F2937',
  },
  pageSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E9D5FF',
    backgroundColor: 'white',
  },
  editBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B5CF6',
    marginLeft: 6,
  },
  profileCard: {
    backgroundColor: 'white',
    borderRadius: CARD_RADIUS,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 3,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F3F4F6',
  },
  cameraBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: 'white',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  userInfo: {
    marginLeft: 20,
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1F2937',
    marginBottom: 6,
  },
  badgeContainer: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: 'white',
    marginLeft: 4,
  },
  contactInfo: {
    gap: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 6,
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    width: (width - SCREEN_PADDING * 2 - 12) / 4,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  statIconBg: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1F2937',
  },
  statLabel: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 2,
  },
  sectionCard: {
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#374151',
    letterSpacing: 0.5,
  },
  updateText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B5CF6',
  },
  measurementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  measurementItem: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 12,
  },
  measurementTextContainer: {
    marginLeft: 10,
    flex: 1,
  },
  measurementLabel: {
    fontSize: 10,
    color: '#9CA3AF',
    fontWeight: '600',
    marginBottom: 2,
  },
  measurementValue: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1F2937',
  },
  measurementSubValue: {
    fontSize: 10,
    color: '#6B7280',
    marginTop: 2,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  preferenceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  preferenceText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4B5563',
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
    marginBottom: 24,
  },
  quickActionCard: {
    width: (width - SCREEN_PADDING * 2 - 40) / 4,
    backgroundColor: 'white',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 1,
    marginBottom: 12,
  },
  quickActionIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F5F3FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickActionLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: '#4B5563',
    textAlign: 'center',
  },
  premiumCardContainer: {
    marginBottom: 20,
  },
  premiumCard: {
    borderRadius: CARD_RADIUS,
    padding: 20,
  },
  premiumLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  crownIconBg: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  premiumTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1F2937',
  },
  premiumSubtitle: {
    fontSize: 11,
    color: '#4B5563',
    lineHeight: 16,
    marginTop: 4,
    width: width * 0.6,
  },
  upgradeBtn: {
    alignSelf: 'stretch',
  },
  upgradeBtnGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 16,
    gap: 8,
  },
  upgradeBtnText: {
    fontSize: 14,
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
