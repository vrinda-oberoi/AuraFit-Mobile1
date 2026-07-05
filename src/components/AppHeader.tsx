import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Colors from '../theme/colors';

interface AppHeaderProps {
  showBack?: boolean;
  onBackPress?: () => void;
  
  showNotification?: boolean;
  showNotificationLeft?: boolean;
  hasNotificationDot?: boolean;
  onNotificationPress?: () => void;
  
  showShare?: boolean;
  onSharePress?: () => void;
  
  showFavorite?: boolean;
  isFavorite?: boolean;
  onFavoritePress?: () => void;
  
  showMore?: boolean;
  onMorePress?: () => void;
  
  showAvatar?: boolean;
  avatarUrl?: string;
  onAvatarPress?: () => void;
  
  title?: string;
  subtitle?: string;
  showLogo?: boolean;
}

export default function AppHeader({
  showBack,
  onBackPress,
  showNotification,
  showNotificationLeft,
  hasNotificationDot = true,
  onNotificationPress,
  showShare,
  onSharePress,
  showFavorite,
  isFavorite,
  onFavoritePress,
  showMore,
  onMorePress,
  showAvatar,
  avatarUrl = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100',
  onAvatarPress,
  title,
  subtitle,
  showLogo = false,
}: AppHeaderProps) {
  const navigation = useNavigation();

  const handleBack = () => {
    if (onBackPress) {
      onBackPress();
    } else if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <View style={styles.header}>
      {/* Left Section */}
      <View style={styles.leftSection}>
        {showBack && (
          <TouchableOpacity style={styles.iconButton} onPress={handleBack}>
            <MaterialCommunityIcons name="chevron-left" size={28} color={Colors.textPrimary} />
          </TouchableOpacity>
        )}
        {showNotificationLeft && (
          <TouchableOpacity style={styles.iconButton} onPress={onNotificationPress}>
            <MaterialCommunityIcons name="bell-outline" size={24} color={Colors.textPrimary} />
            {hasNotificationDot && <View style={styles.notificationDot} />}
          </TouchableOpacity>
        )}
      </View>

      {/* Center Section */}
      <View style={styles.centerSection}>
        {showLogo ? (
          <View style={styles.brandContainer}>
            <Image
              source={require('../../assets/images/logo.png')}
              style={styles.logoImage}
              resizeMode="contain"
            />
            <View style={styles.brandTextContainer}>
              <Text style={styles.brandName}>
                AuraFit <Text style={styles.brandAi}>AI</Text>
              </Text>
              <Text style={styles.brandTagline}>FASHION INTELLIGENCE</Text>
            </View>
          </View>
        ) : (
          title && (
            <View style={styles.titleContainer}>
              <Text style={styles.headerTitle} numberOfLines={1}>
                {title}
              </Text>
              {subtitle && (
                <Text style={styles.headerSubtitle} numberOfLines={1}>
                  {subtitle}
                </Text>
              )}
            </View>
          )
        )}
      </View>

      {/* Right Section */}
      <View style={styles.rightSection}>
        {showFavorite && (
          <TouchableOpacity style={styles.iconButton} onPress={onFavoritePress}>
            <MaterialCommunityIcons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={24}
              color={isFavorite ? Colors.secondary : Colors.textPrimary}
            />
          </TouchableOpacity>
        )}

        {showShare && (
          <TouchableOpacity style={styles.iconButton} onPress={onSharePress}>
            <MaterialCommunityIcons name="share-variant-outline" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
        )}

        {showNotification && (
          <TouchableOpacity style={styles.iconButton} onPress={onNotificationPress}>
            <MaterialCommunityIcons name="bell-outline" size={24} color={Colors.textPrimary} />
            {hasNotificationDot && <View style={styles.notificationDot} />}
          </TouchableOpacity>
        )}

        {showMore && (
          <TouchableOpacity style={styles.iconButton} onPress={onMorePress}>
            <MaterialCommunityIcons name="dots-vertical" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
        )}

        {showAvatar && (
          <TouchableOpacity onPress={onAvatarPress}>
            <Image source={{ uri: avatarUrl }} style={styles.avatar} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    height: 56,
    backgroundColor: 'transparent',
  },
  leftSection: {
    width: 48,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  centerSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: 'auto',
    minWidth: 48,
  },
  iconButton: {
    padding: 8,
    position: 'relative',
  },
  notificationDot: {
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
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E5E7EB',
    marginLeft: 8,
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoImage: {
    width: 32,
    height: 32,
    marginRight: 6,
  },
  brandTextContainer: {
    flexDirection: 'column',
  },
  brandName: {
    fontSize: 18,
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
  titleContainer: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  headerSubtitle: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 1,
  },
});
