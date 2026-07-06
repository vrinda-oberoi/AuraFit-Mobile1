import React, { useEffect } from 'react';
import { StyleSheet, View, Text, ActivityIndicator, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Colors from '../../theme/colors';

import outfitService from '../../services/outfitService';

export default function AILoadingScreen({ route, navigation }: any) {
  useEffect(() => {
    let isMounted = true;
    
    const generate = async () => {
      try {
        const params = route.params?.generationParams || {};
        const data = await outfitService.generateOutfit(params);
        
        if (isMounted) {
          navigation.replace('OutfitPreview', { outfitData: data });
        }
      } catch (error: any) {
        if (isMounted) {
          navigation.goBack();
          // Ideally show alert or toast
          alert(error.message);
        }
      }
    };

    generate();

    return () => { isMounted = false; };
  }, [navigation, route.params]);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#E5D9F2', '#F5E6F5', '#FFFFFF']}
        style={styles.background}
      >
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Image
              source={require('../../../assets/images/logo.png')}
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.title}>AuraFit AI</Text>
          <Text style={styles.subtitle}>FASHION INTELLIGENCE</Text>
          <ActivityIndicator size="large" color={Colors.primary} style={styles.spinner} />
          <Text style={styles.loadingText}>Crafting your perfect outfit...</Text>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  logoImage: {
    width: 60,
    height: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1F2937',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 10,
    fontWeight: '700',
    color: '#6B7280',
    letterSpacing: 2,
    marginBottom: 40,
  },
  spinner: {
    marginBottom: 20,
  },
  loadingText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4B5563',
    textAlign: 'center',
  },
});
