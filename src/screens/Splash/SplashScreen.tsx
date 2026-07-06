import React, { useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import ScreenContainer from '../../components/ScreenContainer';
import { useAuth } from '../../context/AuthContext';

const { width, height } = Dimensions.get('window');

const SplashScreen = ({ navigation }: any) => {
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading) {
      const timer = setTimeout(() => {
        if (isAuthenticated) {
          navigation.replace('MainTabs');
        } else {
          navigation.replace('Welcome');
        }
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isLoading, isAuthenticated, navigation]);

  return (
    <View style={styles.container}>
      <LinearGradient
        // Luxury fashion app gradient: #8F6BFF -> #B98CFF -> #E5A3F6 -> #F3B2D7 -> #D18BFF
        colors={['#8F6BFF', '#B98CFF', '#E5A3F6', '#F3B2D7', '#D18BFF']}
        style={styles.background}
      >
        <ScreenContainer backgroundColor="transparent" style={styles.safeArea}>
          <View style={styles.content}>
            {/* Soft glowing circular halo */}
            <View style={styles.logoContainer}>
              <View style={styles.glowCircle} />
              <Image
                source={require('../../../assets/images/logo.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>

            <View style={styles.titleContainer}>
              <Text style={styles.titleText}>
                <Text style={styles.titlePurple}>AuraFit</Text>
                <Text style={styles.titlePink}> AI</Text>
              </Text>
              <Text style={styles.subtitle}>FASHION INTELLIGENCE</Text>
            </View>

            <View style={styles.dividerContainer}>
              <View style={styles.line} />
              <Text style={styles.sparkleIcon}>✦</Text>
              <View style={styles.line} />
            </View>

            <View style={styles.taglineContainer}>
              <Text style={styles.tagline}>
                <Text style={styles.taglineDeep}>Dress Smart. </Text>
                <Text style={styles.taglinePink}>Feel Confident.</Text>
              </Text>
            </View>
          </View>

          {/* Bottom section with pagination and loading - now directly on gradient */}
          <View style={styles.footer}>
            <View style={styles.pagination}>
              <View style={[styles.dot, styles.activeDot]} />
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>
            <Text style={styles.loadingText}>LOADING...</Text>
          </View>
        </ScreenContainer>
      </LinearGradient>
    </View>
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
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    // Moved lower to match Figma better
    paddingTop: height * 0.15,
  },
  logoContainer: {
    // Reduced logo size by ~12.5%
    width: 210,
    height: 210,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  glowCircle: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    shadowColor: '#FFFFFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 30,
    elevation: 10,
  },
  logo: {
    // Reduced logo size by ~12.5%
    width: 175,
    height: 175,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  titleText: {
    fontSize: 48,
    fontWeight: '300',
    letterSpacing: -1,
  },
  titlePurple: {
    // Kept deep purple for contrast on new gradient
    color: '#4A2A73',
  },
  titlePink: {
    color: '#FFFFFF', // Changed to white for better contrast on deeper gradient
  },
  subtitle: {
    fontSize: 14,
    color: '#4A2A73',
    letterSpacing: 4,
    marginTop: 8,
    fontWeight: '500',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '60%',
    marginVertical: 30,
  },
  line: {
    flex: 1,
    height: 0.5,
    backgroundColor: '#4A2A73',
    opacity: 0.4,
  },
  sparkleIcon: {
    marginHorizontal: 10,
    color: '#4A2A73',
    fontSize: 10,
    opacity: 0.8,
  },
  taglineContainer: {
    alignItems: 'center',
  },
  tagline: {
    fontSize: 18,
    textAlign: 'center',
  },
  taglineDeep: {
    color: '#4A2A73',
    fontWeight: '400',
  },
  taglinePink: {
    color: '#FFFFFF',
    fontWeight: '400',
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 60,
    zIndex: 10,
  },
  pagination: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
    opacity: 0.5,
    marginHorizontal: 4,
  },
  activeDot: {
    width: 20,
    opacity: 1,
  },
  loadingText: {
    // Increased contrast: solid white with higher font weight
    color: '#FFFFFF',
    fontSize: 13,
    letterSpacing: 2.5,
    fontWeight: '800',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});

export default SplashScreen;
