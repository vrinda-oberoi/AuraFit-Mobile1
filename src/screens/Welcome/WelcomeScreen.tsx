import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import ScreenContainer from '../../components/ScreenContainer';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <LinearGradient
        // Soft purple -> pink -> white gradient
        colors={['#E5D9F2', '#F5E6F5', '#FFFFFF']}
        style={styles.background}
      >
        {/* Decorative Background Blobs */}
        <View style={[styles.blob, styles.blobTop, { backgroundColor: '#F0E5FF', opacity: 0.6 }]} />
        <View style={[styles.blob, styles.blobMiddle, { backgroundColor: '#FFE5F9', opacity: 0.4 }]} />

        <ScreenContainer backgroundColor="transparent" style={styles.safeArea}>
          <ScrollView 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Top Section with Butterfly */}
            <View style={styles.headerSection}>
              <View style={styles.textContainer}>
                <Text style={styles.welcomeText}>Welcome to</Text>
                <Text style={styles.titleText}>
                  <Text style={styles.titlePurple}>AuraFit</Text>
                  <Text style={styles.titlePink}> AI</Text>
                </Text>
                <Text style={styles.subtitleText}>Your Personal AI Stylist</Text>
                
                <Text style={styles.descriptionText}>
                  Plan smarter outfits, organize{"\n"}
                  your wardrobe and discover{"\n"}
                  your perfect look with AI.
                </Text>
              </View>

              {/* Butterfly Image with Glow */}
              <View style={styles.butterflyContainer}>
                <View style={styles.butterflyGlow} />
                <Image
                  source={require('../../../assets/images/logo.png')}
                  style={styles.butterflyImage}
                  resizeMode="contain"
                />
              </View>
            </View>

            {/* Sparkle Divider */}
            <View style={styles.dividerContainer}>
              <View style={styles.line} />
              <MaterialCommunityIcons name="star-four-points" size={14} color="#6A4C93" style={styles.sparkleIcon} />
              <View style={styles.line} />
            </View>

            {/* Feature Section */}
            <View style={styles.featureHeader}>
              <Text style={styles.whatYouCanDo}>What you can do</Text>
              <MaterialCommunityIcons name="star-four-points" size={14} color="#B98CFF" style={{marginLeft: 4}} />
            </View>

            {/* 2x2 Feature Grid */}
            <View style={styles.grid}>
              <View style={styles.row}>
                <FeatureCard 
                  icon="wardrobe-outline" 
                  title="Smart Wardrobe" 
                  description="Organize your clothes effortlessly."
                  iconBg="#F3E8FF"
                  iconColor="#8B5CF6"
                />
                <FeatureCard 
                  icon="tshirt-crew-outline" 
                  title="AI Outfit Ideas" 
                  description="Get personalized outfit recommendations."
                  iconBg="#FFF1F2"
                  iconColor="#F43F5E"
                />
              </View>
              <View style={styles.row}>
                <FeatureCard 
                  icon="calendar-month-outline" 
                  title="Weekly Planner" 
                  description="Plan your looks for every day."
                  iconBg="#FFF7ED"
                  iconColor="#F59E0B"
                />
                <FeatureCard 
                  icon="weather-cloudy" 
                  title="Weather Aware" 
                  description="Outfits that match the weather."
                  iconBg="#EFF6FF"
                  iconColor="#3B82F6"
                />
              </View>
            </View>

            {/* Buttons Section */}
            <View style={styles.footerSection}>
              <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('Login')}>
                <LinearGradient
                  colors={['#8F6BFF', '#D18BFF']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.primaryButton}
                >
                  <Text style={styles.primaryButtonText}>Get Started</Text>
                  <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.7} onPress={() => navigation.navigate('Signup')}>
                <Text style={styles.secondaryButtonText}>Create Account</Text>
              </TouchableOpacity>

              {/* Pagination Dots */}
              <View style={styles.pagination}>
                <View style={[styles.dot, styles.activeDot]} />
                <View style={styles.dot} />
                <View style={styles.dot} />
              </View>
            </View>
          </ScrollView>
        </ScreenContainer>
      </LinearGradient>
    </View>
  );
};

interface FeatureCardProps {
  icon: any;
  title: string;
  description: string;
  iconBg: string;
  iconColor: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, iconBg, iconColor }) => (
  <View style={styles.card}>
    <View style={[styles.iconContainer, { backgroundColor: iconBg }]}>
      <MaterialCommunityIcons name={icon} size={24} color={iconColor} />
    </View>
    <Text style={styles.cardTitle}>{title}</Text>
    <Text style={styles.cardDescription}>{description}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
  },
  blob: {
    position: 'absolute',
    borderRadius: 1000,
  },
  blobTop: {
    width: width * 0.8,
    height: width * 0.8,
    top: -50,
    left: -50,
  },
  blobMiddle: {
    width: width * 0.6,
    height: width * 0.6,
    top: height * 0.4,
    right: -100,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
  },
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 20,
    minHeight: height * 0.25,
  },
  textContainer: {
    flex: 1,
    zIndex: 2,
  },
  welcomeText: {
    fontSize: 22,
    color: '#4A2A73',
    fontWeight: '300',
  },
  titleText: {
    fontSize: 36,
    fontWeight: '700',
    marginTop: 4,
  },
  titlePurple: {
    color: '#4A2A73',
  },
  titlePink: {
    color: '#E5A3F6',
  },
  subtitleText: {
    fontSize: 16,
    color: '#4A2A73',
    fontWeight: '600',
    marginTop: 12,
  },
  descriptionText: {
    fontSize: 14,
    color: '#6A4C93',
    lineHeight: 20,
    marginTop: 16,
    fontWeight: '400',
    opacity: 0.8,
  },
  butterflyContainer: {
    position: 'absolute',
    right: -30,
    top: -10,
    width: width * 0.6,
    height: width * 0.6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  butterflyGlow: {
    position: 'absolute',
    width: width * 0.45,
    height: width * 0.45,
    borderRadius: 100,
    backgroundColor: '#FFFFFF',
    opacity: 0.5,
    shadowColor: '#B98CFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 40,
    elevation: 20,
  },
  butterflyImage: {
    width: '100%',
    height: '75%',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 32,
    width: '40%',
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#6A4C93',
    opacity: 0.2,
  },
  sparkleIcon: {
    marginHorizontal: 8,
    opacity: 0.6,
  },
  featureHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  whatYouCanDo: {
    fontSize: 16,
    color: '#4A2A73',
    fontWeight: '700',
  },
  grid: {
    gap: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#4A2A73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
    minHeight: 140,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 14,
    color: '#4A2A73',
    fontWeight: '700',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 11,
    color: '#6A4C93',
    lineHeight: 14,
    opacity: 0.7,
  },
  footerSection: {
    marginTop: 40,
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
  secondaryButton: {
    height: 56,
    borderRadius: 28,
    borderWidth: 1.5,
    borderColor: '#D18BFF',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#8F6BFF',
    fontSize: 18,
    fontWeight: '600',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4A2A73',
    opacity: 0.2,
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#8F6BFF',
    opacity: 1,
    width: 24,
  },
});

export default WelcomeScreen;
