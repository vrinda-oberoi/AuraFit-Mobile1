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
import { MaterialCommunityIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import ScreenContainer from '../../components/ScreenContainer';
import { useAuth } from '../../context/AuthContext';
import { storageService } from '../../services/storageService';

const { width, height } = Dimensions.get('window');

const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [localLoading, setLocalLoading] = useState(false);
  const { login } = useAuth();

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Validation Error', 'Please enter email and password.');
      return;
    }
    setLocalLoading(true);
    try {
      await login(email.trim(), password);
      const storedUser = await storageService.loadUser();
      if (storedUser?.profileCompleted) {
        navigation.replace('MainTabs');
      } else {
        navigation.replace('ProfileIntro');
      }
    } catch (error: any) {
      Alert.alert('Login Error', error.message || 'Invalid email or password.');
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
        // Soft purple -> pink -> white gradient
        colors={['#E5D9F2', '#F5E6F5', '#FFFFFF']}
        style={styles.background}
      >
        {/* Background Decorative Elements */}
        <View style={styles.decorativeTopRight} />
        <View style={styles.decorativeBottomLeft} />
        
        <ScreenContainer backgroundColor="transparent" style={styles.safeArea}>
          <ScrollView 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Header Section */}
            <View style={styles.header}>
              <View style={styles.logoContainer}>
                <View style={styles.logoGlow} />
                <Image
                  source={require('../../../assets/images/logo.png')}
                  style={styles.logo}
                  resizeMode="contain"
                />
              </View>
              
              <Text style={styles.titleText}>
                <Text style={styles.titlePurple}>AuraFit</Text>
                <Text style={styles.titlePink}> AI</Text>
              </Text>
              <Text style={styles.subtitle}>FASHION INTELLIGENCE</Text>
              
              <View style={styles.dividerContainer}>
                <View style={styles.line} />
                <MaterialCommunityIcons name="star-four-points" size={12} color="#4A2A73" style={styles.sparkleIcon} />
                <View style={styles.line} />
              </View>
            </View>

            {/* Welcome Text */}
            <View style={styles.welcomeSection}>
              <Text style={styles.welcomeBack}>Welcome Back 💜</Text>
              <Text style={styles.loginSubtitle}>Login to your account to continue</Text>
            </View>

            {/* Login Card */}
            <View style={styles.loginCard}>
              {/* Email Input */}
              <View style={styles.inputGroup}>
                <View style={styles.labelContainer}>
                  <MaterialCommunityIcons name="email-outline" size={18} color="#8F6BFF" />
                  <Text style={styles.label}>Email Address</Text>
                </View>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter your email"
                    placeholderTextColor="#A0A0A0"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              {/* Password Input */}
              <View style={styles.inputGroup}>
                <View style={styles.labelContainer}>
                  <MaterialCommunityIcons name="lock-outline" size={18} color="#8F6BFF" />
                  <Text style={styles.label}>Password</Text>
                </View>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={[styles.input, { flex: 1 }]}
                    placeholder="Enter your password"
                    placeholderTextColor="#A0A0A0"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!isPasswordVisible}
                  />
                  <TouchableOpacity 
                    onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                    style={styles.eyeIcon}
                  >
                    <Ionicons 
                      name={isPasswordVisible ? "eye-outline" : "eye-off-outline"} 
                      size={20} 
                      color="#A0A0A0" 
                    />
                  </TouchableOpacity>
                </View>
              </View>

              <TouchableOpacity 
                style={styles.forgotPassword}
                onPress={() => Alert.alert('Action Unavailable', 'Password recovery is not supported on the backend. Please register a new account.')}
              >
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
              </TouchableOpacity>
            </View>

            {/* Action Buttons */}
            <View style={styles.buttonSection}>
              <TouchableOpacity activeOpacity={0.8} onPress={handleLogin} disabled={localLoading}>
                <LinearGradient
                  colors={['#8F6BFF', '#D18BFF']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.primaryButton, localLoading && { opacity: 0.8 }]}
                >
                  <Text style={styles.primaryButtonText}>Login</Text>
                  {localLoading ? (
                    <ActivityIndicator size="small" color="#FFFFFF" />
                  ) : (
                    <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
                  )}
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.googleButton} 
                activeOpacity={0.7} 
                onPress={() => Alert.alert('Action Unavailable', 'Google Sign-In is not supported on the backend. Please log in with your email and password.')}
              >
                <View style={styles.googleIconContainer}>
                  <FontAwesome5 name="google" size={18} color="#EA4335" />
                </View>
                <Text style={styles.googleButtonText}>Continue with Google</Text>
              </TouchableOpacity>
            </View>

            {/* Bottom Footer Section */}
            <View style={styles.footer}>
              <View style={styles.footerDivider}>
                <View style={styles.footerLine} />
                <MaterialCommunityIcons name="shield-check-outline" size={16} color="#8F6BFF" style={styles.shieldIcon} />
                <View style={styles.footerLine} />
              </View>
              <Text style={styles.safeText}>Your data is safe and secure</Text>
            </View>
          </ScrollView>

          {/* Decorative Corner Flowers (Positions fixed relative to screen) */}
          <View style={styles.flowerBottomLeft}>
            {/* Visual representation of corner flowers */}
            <MaterialCommunityIcons name="flower-outline" size={60} color="rgba(143, 107, 255, 0.15)" />
          </View>
          <View style={styles.flowerBottomRight}>
            <MaterialCommunityIcons name="flower-outline" size={80} color="rgba(209, 139, 255, 0.15)" />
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
  decorativeTopRight: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: '#F5E6F5',
    opacity: 0.5,
  },
  decorativeBottomLeft: {
    position: 'absolute',
    bottom: -100,
    left: -100,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#E5D9F2',
    opacity: 0.4,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 40,
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoContainer: {
    width: 150,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  logoGlow: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFFFFF',
    shadowColor: '#B98CFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 30,
    elevation: 15,
    opacity: 0.8,
  },
  logo: {
    width: '100%',
    height: '70%',
  },
  titleText: {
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
  subtitle: {
    fontSize: 12,
    color: '#4A2A73',
    letterSpacing: 4,
    marginTop: 6,
    fontWeight: '600',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    marginTop: 20,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#4A2A73',
    opacity: 0.15,
  },
  sparkleIcon: {
    marginHorizontal: 8,
    opacity: 0.6,
  },
  welcomeSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  welcomeBack: {
    fontSize: 24,
    color: '#4A2A73',
    fontWeight: '700',
    marginBottom: 6,
  },
  loginSubtitle: {
    fontSize: 14,
    color: '#6A4C93',
    opacity: 0.7,
  },
  loginCard: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 30,
    padding: 24,
    shadowColor: '#4A2A73',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 5,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 20,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    marginLeft: 4,
  },
  label: {
    fontSize: 14,
    color: '#4A2A73',
    fontWeight: '600',
    marginLeft: 8,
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
  input: {
    fontSize: 15,
    color: '#4A2A73',
  },
  eyeIcon: {
    padding: 4,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: -8,
  },
  forgotPasswordText: {
    color: '#8F6BFF',
    fontSize: 13,
    fontWeight: '600',
  },
  buttonSection: {
    width: '100%',
    gap: 16,
  },
  primaryButton: {
    height: 56,
    borderRadius: 28,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#8F6BFF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginRight: 8,
  },
  googleButton: {
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  googleIconContainer: {
    marginRight: 12,
  },
  googleButtonText: {
    color: '#4A2A73',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    marginTop: 40,
    alignItems: 'center',
  },
  footerDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '40%',
    marginBottom: 12,
  },
  footerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#8F6BFF',
    opacity: 0.2,
  },
  shieldIcon: {
    marginHorizontal: 10,
    opacity: 0.8,
  },
  safeText: {
    fontSize: 12,
    color: '#6A4C93',
    opacity: 0.7,
    fontWeight: '500',
  },
  flowerBottomLeft: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    zIndex: -1,
  },
  flowerBottomRight: {
    position: 'absolute',
    bottom: 20,
    right: -10,
    zIndex: -1,
    transform: [{ rotate: '-15deg' }],
  },
});

export default LoginScreen;
