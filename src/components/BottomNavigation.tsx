import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function BottomNavigation({ state, descriptors, navigation }: any) {
  const insets = useSafeAreaInsets();
  
  const tabs = [
    { name: 'DashboardTab', iconActive: 'home-variant', iconInactive: 'view-dashboard-outline', label: 'Dashboard' },
    { name: 'WardrobeTab', iconActive: 'wardrobe', iconInactive: 'wardrobe-outline', label: 'Wardrobe' },
    { name: 'GenerateTab', iconActive: 'star-four-points', iconInactive: 'star-four-points', label: 'Generate', central: true },
    { name: 'PlannerTab', iconActive: 'calendar-month', iconInactive: 'calendar-month-outline', label: 'Planner' },
    { name: 'ProfileTab', iconActive: 'account', iconInactive: 'account-outline', label: 'Profile' },
  ];

  return (
    <View style={[styles.bottomNav, { height: Platform.OS === 'ios' ? 88 : 70, paddingBottom: Platform.OS === 'ios' ? insets.bottom || 24 : 12 }]}>
      {state.routes.map((route: any, index: number) => {
        const isFocused = state.index === index;
        const tabInfo = tabs.find((t) => t.name === route.name) || {
          name: route.name,
          iconActive: 'help',
          iconInactive: 'help-outline',
          label: route.name,
          central: false,
        };

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        if (tabInfo.central) {
          return (
            <TouchableOpacity key={route.key} onPress={onPress} style={styles.navItemCentral} activeOpacity={0.8}>
              <LinearGradient colors={['#8B5CF6', '#D946EF']} style={styles.centralButton}>
                <MaterialCommunityIcons name={tabInfo.iconActive as any} size={28} color="white" />
              </LinearGradient>
              <Text style={[styles.navText, { marginTop: 4, color: isFocused ? '#8B5CF6' : '#9CA3AF' }]}>
                {tabInfo.label}
              </Text>
            </TouchableOpacity>
          );
        }

        return (
          <TouchableOpacity key={route.key} onPress={onPress} style={styles.navItem} activeOpacity={0.7}>
            <MaterialCommunityIcons
              name={(isFocused ? tabInfo.iconActive : tabInfo.iconInactive) as any}
              size={26}
              color={isFocused ? '#8B5CF6' : '#9CA3AF'}
            />
            <Text style={[styles.navText, { color: isFocused ? '#8B5CF6' : '#9CA3AF' }]}>
              {tabInfo.label}
            </Text>
            {isFocused && <View style={styles.activeIndicator} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
    position: 'relative',
  },
  navItemCentral: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -20,
  },
  centralButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  navText: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 4,
  },
  activeIndicator: {
    position: 'absolute',
    top: 0,
    width: 16,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#8B5CF6',
  },
});
