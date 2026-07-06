import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons, Ionicons, Feather } from '@expo/vector-icons';
import ScreenContainer from '../../components/ScreenContainer';
import { useAuth } from '../../context/AuthContext';

const { width, height } = Dimensions.get('window');

const ProfileSetupScreen = ({ navigation }: any) => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [heightValue, setHeightValue] = useState('');
  const [selectedBodyType, setSelectedBodyType] = useState('Athletic');
  const [wardrobeSize, setWardrobeSize] = useState('');
  const [selectedColors, setSelectedColors] = useState<string[]>(['#8F6BFF', '#E5A3F6']);
  const [localLoading, setLocalLoading] = useState(false);
  const { updateProfile, user } = useAuth();

  React.useEffect(() => {
    if (user) {
      if (user.name) setName(user.name);
      if (user.age) setAge(String(user.age));
      if (user.height) setHeightValue(String(user.height));
      if (user.bodyType) setSelectedBodyType(user.bodyType);
      if (user.wardrobeSize) setWardrobeSize(user.wardrobeSize);
      if (user.stylePreferences && user.stylePreferences.length > 0) setSelectedColors(user.stylePreferences);
    }
  }, [user]);

  const bodyTypes = [
    { id: 'Slim', label: 'Slim', icon: 'human-female' },
    { id: 'Athletic', label: 'Athletic', icon: 'human-female' },
    { id: 'Hourglass', label: 'Hourglass', icon: 'human-female' },
    { id: 'Pear', label: 'Pear', icon: 'human-female' },
    { id: 'Apple', label: 'Apple', icon: 'human-female' },
  ];

  const colorChips = [
    '#8F6BFF', // Purple
    '#E5A3F6', // Pink
    '#FBCFE8', // Light Pink
    '#D1B3FF', // Lavender
    '#60A5FA', // Blue
    '#99F6E4', // Mint
    '#E7D1B5', // Beige
  ];

  const toggleColor = (color: string) => {
    if (selectedColors.includes(color)) {
      setSelectedColors(selectedColors.filter((c) => c !== color));
    } else if (selectedColors.length < 5) {
      setSelectedColors([...selectedColors, color]);
    }
  };

  const handleContinue = async () => {
    setLocalLoading(true);
    try {
      const profileData: any = {
        name: name.trim() || undefined,
        age: age ? Number(age) : undefined,
        height: heightValue ? Number(heightValue) : undefined,
        bodyType: selectedBodyType,
        wardrobeSize: wardrobeSize,
        stylePreferences: selectedColors,
      };
      await updateProfile(profileData);
      navigation.replace('MainTabs');
    } catch (error: any) {
      Alert.alert('Profile Setup Error', error.message || 'Something went wrong.');
    } finally {
      setLocalLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <LinearGradient colors={['#E5D9F2', '#F5E6F5', '#FFFFFF']} style={styles.background}>
        <ScreenContainer backgroundColor="transparent" style={styles.safeArea}>
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            {/* Header Navigation */}
            <View style={styles.navHeader}>
              <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back" size={20} color="#4A2A73" />
              </TouchableOpacity>
              <View style={styles.logoGroup}>
                <View style={styles.logoContainer}>
                  <View style={styles.logoGlow} />
                  <Image source={require('../../../assets/images/logo.png')} style={styles.logo} resizeMode="contain" />
                </View>
                <Text style={styles.brandTitle}>
                  <Text style={styles.titlePurple}>AuraFit</Text>
                  <Text style={styles.titlePink}> AI</Text>
                </Text>
                <Text style={styles.subtitle}>FASHION INTELLIGENCE</Text>
              </View>
              <View style={{ width: 40 }} />
            </View>

            {/* Screen Title Section */}
            <View style={styles.titleSection}>
              <Text style={styles.mainHeading}>Set Up Your Style Profile</Text>
              <Text style={styles.description}>Help us understand you better to personalize your experience</Text>
              <View style={styles.dividerContainer}>
                <View style={styles.line} />
                <MaterialCommunityIcons name="star-four-points" size={12} color="#B98CFF" style={styles.sparkleIcon} />
                <View style={styles.line} />
              </View>
            </View>

            {/* Main Glassmorphism Form Card */}
            <View style={styles.formCard}>
              {/* Field: Name */}
              <View style={styles.fieldSection}>
                <View style={styles.labelRow}>
                  <Feather name="user" size={18} color="#8F6BFF" />
                  <Text style={styles.fieldLabel}>Name</Text>
                </View>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter your name"
                    placeholderTextColor="#A0A0A0"
                    value={name}
                    onChangeText={setName}
                  />
                </View>
              </View>

              {/* Row: Age & Height */}
              <View style={styles.row}>
                <View style={[styles.fieldSection, { flex: 1, marginRight: 8 }]}>
                  <View style={styles.labelRow}>
                    <MaterialCommunityIcons name="calendar-outline" size={18} color="#8F6BFF" />
                    <Text style={styles.fieldLabel}>Age</Text>
                  </View>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={styles.input}
                      placeholder="Enter age"
                      placeholderTextColor="#A0A0A0"
                      keyboardType="numeric"
                      value={age}
                      onChangeText={setAge}
                    />
                  </View>
                </View>
                <View style={[styles.fieldSection, { flex: 1, marginLeft: 8 }]}>
                  <View style={styles.labelRow}>
                    <MaterialCommunityIcons name="ruler" size={18} color="#8F6BFF" />
                    <Text style={styles.fieldLabel}>Height</Text>
                  </View>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={[styles.input, { flex: 1 }]}
                      placeholder="Enter height"
                      placeholderTextColor="#A0A0A0"
                      keyboardType="numeric"
                      value={heightValue}
                      onChangeText={setHeightValue}
                    />
                    <Text style={styles.unitText}>cm</Text>
                  </View>
                </View>
              </View>

              {/* Body Type Selection */}
              <View style={styles.fieldSection}>
                <View style={styles.labelRow}>
                  <MaterialCommunityIcons name="human-female" size={18} color="#8F6BFF" />
                  <Text style={styles.fieldLabel}>Your Body Type</Text>
                </View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.bodyTypeGrid}>
                  {bodyTypes.map((type) => (
                    <TouchableOpacity
                      key={type.id}
                      style={[styles.bodyTypeCard, selectedBodyType === type.id && styles.bodyTypeCardSelected]}
                      onPress={() => setSelectedBodyType(type.id)}
                    >
                      <MaterialCommunityIcons
                        name={type.icon as any}
                        size={32}
                        color={selectedBodyType === type.id ? '#8F6BFF' : '#B98CFF'}
                      />
                      <Text style={[styles.bodyTypeLabel, selectedBodyType === type.id && styles.bodyTypeLabelSelected]}>
                        {type.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              {/* Wardrobe Size */}
              <View style={styles.fieldSection}>
                <View style={styles.labelRow}>
                  <MaterialCommunityIcons name="tshirt-crew-outline" size={18} color="#8F6BFF" />
                  <Text style={styles.fieldLabel}>Wardrobe Size</Text>
                </View>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    placeholder="e.g. Medium, Large, 50 items"
                    placeholderTextColor="#A0A0A0"
                    value={wardrobeSize}
                    onChangeText={setWardrobeSize}
                  />
                </View>
              </View>

              {/* Favorite Colors */}
              <View style={styles.fieldSection}>
                <View style={styles.labelRow}>
                  <MaterialCommunityIcons name="palette-outline" size={18} color="#8F6BFF" />
                  <Text style={styles.fieldLabel}>Favorite Colors</Text>
                  <Text style={styles.smallSubtitle}>(Choose up to 5)</Text>
                </View>
                <View style={styles.colorRow}>
                  {colorChips.map((color, index) => (
                    <TouchableOpacity
                      key={index}
                      style={[styles.colorChip, { backgroundColor: color }, selectedColors.includes(color) && styles.colorChipSelected]}
                      onPress={() => toggleColor(color)}
                    />
                  ))}
                  <TouchableOpacity style={styles.addColorButton}>
                    <Ionicons name="add" size={20} color="#8F6BFF" />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Continue Button */}
              <TouchableOpacity activeOpacity={0.8} style={styles.buttonShadow} onPress={handleContinue} disabled={localLoading}>
                <LinearGradient
                  colors={['#8F6BFF', '#D18BFF']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.primaryButton, localLoading && { opacity: 0.8 }]}
                >
                  <Text style={styles.buttonText}>Continue</Text>
                  {localLoading ? (
                    <ActivityIndicator size="small" color="#FFFFFF" />
                  ) : (
                    <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
                  )}
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </ScrollView>

          {/* Background Decorative Particles */}
          <View style={[styles.particle, { top: '15%', left: '10%', width: 4, height: 4 }]} />
          <View style={[styles.particle, { top: '35%', right: '8%', width: 6, height: 6 }]} />
          <View style={[styles.particle, { bottom: '20%', left: '12%', width: 5, height: 5 }]} />
        </ScreenContainer>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 40,
  },
  navHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4A2A73',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  logoGroup: {
    alignItems: 'center',
  },
  logoContainer: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  logoGlow: {
    position: 'absolute',
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    shadowColor: '#B98CFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 10,
    opacity: 0.7,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  brandTitle: {
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  titlePurple: {
    color: '#4A2A73',
  },
  titlePink: {
    color: '#E5A3F6',
  },
  subtitle: {
    fontSize: 8,
    color: '#4A2A73',
    letterSpacing: 3,
    marginTop: 2,
    fontWeight: '600',
    opacity: 0.7,
  },
  titleSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  mainHeading: {
    fontSize: 26,
    color: '#4A2A73',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#6A4C93',
    textAlign: 'center',
    paddingHorizontal: 20,
    opacity: 0.7,
    lineHeight: 20,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '30%',
    marginTop: 16,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#B98CFF',
    opacity: 0.3,
  },
  sparkleIcon: {
    marginHorizontal: 10,
    opacity: 0.6,
  },
  formCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 30,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.8)',
    shadowColor: '#4A2A73',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
  },
  fieldSection: {
    marginBottom: 20,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    paddingLeft: 4,
  },
  fieldLabel: {
    fontSize: 14,
    color: '#4A2A73',
    fontWeight: '700',
    marginLeft: 8,
  },
  smallSubtitle: {
    fontSize: 11,
    color: '#6A4C93',
    marginLeft: 8,
    opacity: 0.6,
  },
  inputWrapper: {
    height: 52,
    backgroundColor: '#F9F7FF',
    borderRadius: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0E5FF',
  },
  dropdownWrapper: {
    height: 52,
    backgroundColor: '#F9F7FF',
    borderRadius: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0E5FF',
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#4A2A73',
    fontWeight: '500',
  },
  inputText: {
    fontSize: 14,
    color: '#4A2A73',
    fontWeight: '500',
  },
  unitText: {
    fontSize: 13,
    color: '#6A4C93',
    fontWeight: '600',
    opacity: 0.6,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  bodyTypeGrid: {
    paddingVertical: 8,
    paddingHorizontal: 4,
    gap: 12,
  },
  bodyTypeCard: {
    width: 78,
    height: 100,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4A2A73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  bodyTypeCardSelected: {
    backgroundColor: '#F3E8FF',
    borderColor: '#8F6BFF',
  },
  bodyTypeLabel: {
    fontSize: 11,
    color: '#6A4C93',
    marginTop: 8,
    fontWeight: '600',
  },
  bodyTypeLabelSelected: {
    color: '#8F6BFF',
    fontWeight: '700',
  },
  colorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 4,
  },
  colorChip: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorChipSelected: {
    borderColor: '#4A2A73',
  },
  addColorButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0E5FF',
  },
  buttonShadow: {
    marginTop: 10,
    shadowColor: '#8F6BFF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  primaryButton: {
    height: 56,
    borderRadius: 28,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginRight: 8,
  },
  particle: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    opacity: 0.4,
    zIndex: -1,
  },
});

export default ProfileSetupScreen;
