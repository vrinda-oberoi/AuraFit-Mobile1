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

const SignupScreen = ({ navigation }: any) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [localLoading, setLocalLoading] = useState(false);
  const { signup } = useAuth();

  const handleSignup = async () => {
    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      Alert.alert('Validation Error', 'Please fill in all fields.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Validation Error', 'Passwords do not match.');
      return;
    }
    if (!agreeToTerms) {
      Alert.alert('Validation Error', 'Please agree to the Terms of Service and Privacy Policy.');
      return;
    }

    setLocalLoading(true);
    try {
      await signup(fullName.trim(), email.trim(), password);
      navigation.replace('ProfileIntro');
    } catch (error: any) {
      Alert.alert('Signup Error', error.message || 'Something went wrong during sign up.');
    } finally {
      setLocalLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <LinearGradient
        // Matching the luxury fashion app gradient from previous screens
        colors={['#E5D9F2', '#F5E6F5', '#FFFFFF']}
        style={styles.background}
      >
        {/* Background Decorative Particles */}
        <View style={[styles.particle, { top: '10%', left: '20%', width: 6, height: 6 }]} />
        <View style={[styles.particle, { top: '40%', right: '15%', width: 4, height: 4 }]} />
        <View style={[styles.particle, { bottom: '30%', left: '10%', width: 5, height: 5 }]} />

        <ScreenContainer backgroundColor="transparent" style={styles.safeArea}>
          <ScrollView 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Top Section */}
            <View style={styles.header}>
              <View style={styles.logoContainer}>
                <View style={styles.logoGlow} />
                <Image
                  source={require("../../../assets/images/logo.png")}
                  style={styles.logo}
                  resizeMode="contain"
                />
              </View>
              
              <Text style={styles.brandTitle}>
                <Text style={styles.titlePurple}>AuraFit</Text>
                <Text style={styles.titlePink}> AI</Text>
              </Text>
              
              <View style={styles.taglineRow}>
                <MaterialCommunityIcons name="star-four-points" size={14} color="#8F6BFF" />
                <Text style={styles.taglineText}> Your Personal AI Stylist </Text>
                <MaterialCommunityIcons name="star-four-points" size={14} color="#8F6BFF" />
              </View>
            </View>

            {/* Main Signup Card */}
            <View style={styles.card}>
              <Text style={styles.cardHeading}>Create Your Account</Text>
              <Text style={styles.cardSubtitle}>Join AuraFit AI and start your fashion journey</Text>

              {/* Form Fields */}
              <View style={styles.form}>
                {/* Full Name */}
                <View style={styles.inputWrapper}>
                  <Feather name="user" size={20} color="#8F6BFF" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Full Name"
                    placeholderTextColor="#A0A0A0"
                    value={fullName}
                    onChangeText={setFullName}
                  />
                  <MaterialCommunityIcons name="account-details-outline" size={20} color="#D1D1D1" style={styles.rightIcon} />
                </View>

                {/* Email Address */}
                <View style={styles.inputWrapper}>
                  <MaterialCommunityIcons name="email-outline" size={20} color="#8F6BFF" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Email Address"
                    placeholderTextColor="#A0A0A0"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>

                {/* Password */}
                <View style={styles.inputWrapper}>
                  <Feather name="lock" size={20} color="#8F6BFF" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor="#A0A0A0"
                    secureTextEntry={!isPasswordVisible}
                    value={password}
                    onChangeText={setPassword}
                  />
                  <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
                    <Ionicons 
                      name={isPasswordVisible ? "eye-outline" : "eye-off-outline"} 
                      size={20} 
                      color="#A0A0A0" 
                    />
                  </TouchableOpacity>
                </View>

                {/* Confirm Password */}
                <View style={styles.inputWrapper}>
                  <Feather name="lock" size={20} color="#8F6BFF" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Confirm Password"
                    placeholderTextColor="#A0A0A0"
                    secureTextEntry={!isConfirmPasswordVisible}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                  />
                  <TouchableOpacity onPress={() => setIsConfirmPasswordVisible(!isConfirmPasswordVisible)}>
                    <Ionicons 
                      name={isConfirmPasswordVisible ? "eye-outline" : "eye-off-outline"} 
                      size={20} 
                      color="#A0A0A0" 
                    />
                  </TouchableOpacity>
                </View>

                {/* Primary Button */}
                <TouchableOpacity activeOpacity={0.8} style={styles.buttonShadow} onPress={handleSignup} disabled={localLoading}>
                  <LinearGradient
                    colors={['#8F6BFF', '#D18BFF']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[styles.primaryButton, localLoading && { opacity: 0.8 }]}
                  >
                    <Text style={styles.buttonText}>Create Account</Text>
                    {localLoading ? (
                      <ActivityIndicator size="small" color="#FFFFFF" />
                    ) : (
                      <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
                    )}
                  </LinearGradient>
                </TouchableOpacity>

                {/* Terms & Conditions */}
                <View style={styles.termsRow}>
                  <TouchableOpacity 
                    style={[styles.checkbox, agreeToTerms && styles.checkboxActive]}
                    onPress={() => setAgreeToTerms(!agreeToTerms)}
                  >
                    {agreeToTerms && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
                  </TouchableOpacity>
                  <Text style={styles.termsText}>
                    I agree to the <Text style={styles.linkText}>Terms of Service</Text> and{' '}
                    <Text style={styles.linkText}>Privacy Policy</Text>
                  </Text>
                </View>
              </View>
            </View>

            {/* Bottom Footer */}
            <TouchableOpacity style={styles.footer} onPress={() => navigation.navigate('Login')}>
              <Text style={styles.footerText}>
                Already have an account? <Text style={styles.loginBold}>Login →</Text>
              </Text>
            </TouchableOpacity>
          </ScrollView>

          {/* Decorations */}
          <View style={styles.flowerTopRight}>
            <MaterialCommunityIcons name="flower-outline" size={120} color="rgba(209, 139, 255, 0.1)" />
          </View>
          <View style={styles.flowerBottomLeft}>
            <MaterialCommunityIcons name="flower-outline" size={150} color="rgba(143, 107, 255, 0.15)" />
          </View>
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
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  particle: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    opacity: 0.6,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoContainer: {
    width: 150,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  logoGlow: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 40,
    backgroundColor: '#ffffff',
    shadowColor: '#B98CFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 25,
    elevation: 10,
    opacity: 0.7,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  brandTitle: {
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  titlePurple: {
    color: '#4A2A73',
  },
  titlePink: {
    color: '#E5A3F6',
  },
  taglineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  taglineText: {
    fontSize: 13,
    color: '#6A4C93',
    fontWeight: '500',
    letterSpacing: 0.5,
    marginHorizontal: 4,
  },
  card: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.75)',
    borderRadius: 32,
    padding: 24,
    shadowColor: '#4A2A73',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.1,
    shadowRadius: 24,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.8)',
  },
  cardHeading: {
    fontSize: 22,
    color: '#4A2A73',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 6,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#6A4C93',
    textAlign: 'center',
    opacity: 0.7,
    marginBottom: 28,
  },
  form: {
    gap: 16,
  },
  inputWrapper: {
    width: '100%',
    height: 56,
    backgroundColor: '#F9F7FF',
    borderRadius: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0E5FF',
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#4A2A73',
    fontWeight: '500',
  },
  rightIcon: {
    marginLeft: 8,
  },
  buttonShadow: {
    marginTop: 8,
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
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
    paddingHorizontal: 4,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#8F6BFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginTop: 1,
  },
  checkboxActive: {
    backgroundColor: '#8F6BFF',
  },
  termsText: {
    flex: 1,
    fontSize: 13,
    color: '#6A4C93',
    lineHeight: 18,
  },
  linkText: {
    color: '#8F6BFF',
    fontWeight: '600',
  },
  footer: {
    marginTop: 32,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#6A4C93',
  },
  loginBold: {
    color: '#8F6BFF',
    fontWeight: '700',
  },
  flowerTopRight: {
    position: 'absolute',
    top: -20,
    right: -30,
    zIndex: -1,
    transform: [{ rotate: '45deg' }],
  },
  flowerBottomLeft: {
    position: 'absolute',
    bottom: -30,
    left: -40,
    zIndex: -1,
  },
});

export default SignupScreen;
