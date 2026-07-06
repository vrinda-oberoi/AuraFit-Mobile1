import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import ScreenContainer from '../../components/ScreenContainer';
import { useAuth } from '../../context/AuthContext';

const { width, height } = Dimensions.get('window');

const ProfileIntroScreen = ({ navigation }: any) => {
  const { user, fetchProfile } = useAuth();

  React.useEffect(() => {
    if (!user) {
      fetchProfile().catch(console.error);
    }
  }, [user, fetchProfile]);

  const firstName = user?.name ? user.name.split(' ')[0] : null;

  return (
    <View style={styles.container}>
      <LinearGradient
        // Soft purple -> pink -> white gradient consistent with previous screens
        colors={['#E5D9F2', '#F5E6F5', '#FFFFFF']}
        style={styles.background}
      >
        {/* Background Decorative Waves & Particles */}
        <View style={styles.topRightWave} />
        <View style={styles.bottomLeftWave} />
        
        {/* Subtle Glowing Particles */}
        <View style={[styles.particle, { top: '15%', left: '10%', width: 4, height: 4 }]} />
        <View style={[styles.particle, { top: '45%', right: '12%', width: 6, height: 6 }]} />
        <View style={[styles.particle, { bottom: '25%', left: '15%', width: 5, height: 5 }]} />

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
                  source={require("../../../assets/images/logo.png")}
                  style={styles.logo}
                  resizeMode="contain"
                />
              </View>
              
              <Text style={styles.brandTitle}>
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

            {/* Personalized Welcome Text */}
            <View style={styles.welcomeSection}>
              <Text style={styles.greeting}>
                <Text style={styles.textPurple}>Hi{firstName ? ', ' : ''}</Text>
                {firstName && <Text style={styles.textPink}>{firstName}</Text>}
                <Text> 👋</Text>
              </Text>
              
              <View style={styles.sparkleDivider}>
                <View style={styles.smallLine} />
                <MaterialCommunityIcons name="star-four-points" size={14} color="#B98CFF" style={styles.sparkleGap} />
                <View style={styles.smallLine} />
              </View>
            </View>

            {/* Description Section */}
            <View style={styles.descriptionContainer}>
              <Text style={styles.excitedText}>We're so excited to have you here!</Text>
              <Text style={styles.introText}>
                Let's set up your style profile so AuraFit AI can understand your taste and create looks that are{' '}
                <Text style={styles.textPinkBold}>truly you.</Text>
              </Text>
            </View>

            {/* Feature Cards List */}
            <View style={styles.cardList}>
              <FeatureCard 
                icon="hanger" 
                title="Personalized for You" 
                description="We'll learn your style preferences, body type and lifestyle."
                iconBg="#F3E8FF"
                iconColor="#8F6BFF"
              />
              <FeatureCard 
                icon="wardrobe-outline" 
                title="Smarter Recommendations" 
                description="Get AI-powered outfit ideas that match your vibe and occasion."
                iconBg="#FFF1F2"
                iconColor="#E5A3F6"
              />
              <FeatureCard 
                icon="heart-outline" 
                title="Your Style Journey" 
                description="Save, plan and discover outfits that make you feel confident."
                iconBg="#EFF6FF"
                iconColor="#8F6BFF"
              />
            </View>

            {/* Action Buttons */}
            <View style={styles.footer}>
              <TouchableOpacity activeOpacity={0.8} style={styles.buttonShadow} onPress={() => navigation.navigate('ProfileSetup')}>
                <LinearGradient
                  colors={['#8F6BFF', '#D18BFF']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.primaryButton}
                >
                  <Text style={styles.buttonText}>Let's Set Up Your Profile</Text>
                  <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity style={styles.laterButton} onPress={() => navigation.navigate('MainTabs')}>
                <Text style={styles.laterText}>I'll do this later</Text>
              </TouchableOpacity>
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
    <View style={[styles.iconBox, { backgroundColor: iconBg }]}>
      <MaterialCommunityIcons name={icon} size={24} color={iconColor} />
    </View>
    <View style={styles.cardTextContent}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDescription}>{description}</Text>
    </View>
  </View>
);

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
  topRightWave: {
    position: 'absolute',
    top: -50,
    right: -30,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#F5E6F5',
    opacity: 0.5,
  },
  bottomLeftWave: {
    position: 'absolute',
    bottom: -60,
    left: -40,
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: '#E5D9F2',
    opacity: 0.4,
  },
  particle: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    opacity: 0.6,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoContainer: {
    width: 130,
    height: 130,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  logoGlow: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#FFFFFF',
    shadowColor: '#B98CFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 25,
    elevation: 12,
    opacity: 0.8,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  brandTitle: {
    fontSize: 28,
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
    fontSize: 10,
    color: '#4A2A73',
    letterSpacing: 4,
    marginTop: 6,
    fontWeight: '600',
    opacity: 0.8,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '40%',
    marginTop: 16,
  },
  line: {
    flex: 1,
    height: 0.5,
    backgroundColor: '#4A2A73',
    opacity: 0.15,
  },
  sparkleIcon: {
    marginHorizontal: 8,
    opacity: 0.6,
  },
  welcomeSection: {
    alignItems: 'center',
    marginTop: 3,
    marginBottom: 16,
  },
  greeting: {
    fontSize: 34,
    fontWeight: '700',
    marginBottom: 8,
  },
  textPurple: {
    color: '#4A2A73',
  },
  textPink: {
    color: '#E5A3F6',
  },
  sparkleDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '30%',
  },
  smallLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#B98CFF',
    opacity: 0.2,
  },
  sparkleGap: {
    marginHorizontal: 10,
    opacity: 0.5,
  },
  descriptionContainer: {
    alignItems: 'center',
    marginBottom: 32,
    paddingHorizontal: 10,
  },
  excitedText: {
    fontSize: 18,
    color: '#4A2A73',
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  introText: {
    fontSize: 14,
    color: '#6A4C93',
    textAlign: 'center',
    lineHeight: 20,
    opacity: 0.8,
  },
  textPinkBold: {
    color: '#E5A3F6',
    fontWeight: '700',
  },
  cardList: {
    width: '100%',
    gap: 16,
    marginBottom: 40,
  },
  card: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 24,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#4A2A73',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.8)',
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cardTextContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    color: '#4A2A73',
    fontWeight: '700',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 13,
    color: '#6A4C93',
    lineHeight: 18,
    opacity: 0.7,
  },
  footer: {
    width: '100%',
    alignItems: 'center',
    gap: 16,
  },
  buttonShadow: {
    width: '100%',
    shadowColor: '#8F6BFF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  primaryButton: {
    height: 58,
    borderRadius: 29,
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
  laterButton: {
    paddingVertical: 10,
  },
  laterText: {
    fontSize: 14,
    color: '#8F6BFF',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});

export default ProfileIntroScreen;
