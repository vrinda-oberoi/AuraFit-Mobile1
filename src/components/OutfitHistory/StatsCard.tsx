import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface StatsCardProps {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  value: string;
  label: string;
  color: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ icon, value, label, color }) => (
  <View style={styles.statsCard}>
    <View style={[styles.statsIconBg, { backgroundColor: `${color}10` }]}>
      <MaterialCommunityIcons name={icon} size={22} color={color} />
    </View>
    <View style={styles.statsContent}>
      <Text style={styles.statsValue}>{value}</Text>
      <Text style={styles.statsLabel}>{label}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  statsCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  statsIconBg: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statsContent: {
    alignItems: 'center',
  },
  statsValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },
  statsLabel: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
  },
});

export default StatsCard;
