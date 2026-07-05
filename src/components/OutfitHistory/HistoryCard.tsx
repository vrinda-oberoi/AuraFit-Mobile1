import React from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface HistoryCardProps {
  item: {
    date: string;
    occasion: string;
    weather: string;
    description: string;
    images: string[];
    isSaved: boolean;
  };
}

const HistoryCard: React.FC<HistoryCardProps> = ({ item }) => (
  <View style={styles.historyCardContainer}>
    <Text style={styles.historyDate}>{item.date}</Text>
    <View style={styles.historyCard}>
      <View style={styles.historyLayout}>
        <View style={styles.imageGrid}>
          {item.images.map((img, idx) => (
            <Image key={idx} source={{ uri: img }} style={styles.outfitThumb} />
          ))}
        </View>

        <View style={styles.historyInfo}>
          <View style={styles.badgeRow}>
            <View style={styles.occasionBadge}>
              <Text style={styles.occasionText}>{item.occasion}</Text>
            </View>
            <View style={styles.weatherBadge}>
              <MaterialCommunityIcons name="weather-partly-cloudy" size={14} color="#8B5CF6" />
              <Text style={styles.weatherText}>{item.weather}</Text>
            </View>
            <TouchableOpacity style={styles.moreBtn}>
              <MaterialCommunityIcons name="dots-horizontal" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          <Text style={styles.outfitDesc} numberOfLines={2}>
            {item.description}
          </Text>

          <View style={styles.historyActions}>
            <TouchableOpacity style={styles.actionBtnOutline}>
              <MaterialCommunityIcons name="eye-outline" size={16} color="#8B5CF6" />
              <Text style={styles.actionBtnText}>View</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtnOutline}>
              <MaterialCommunityIcons
                name={item.isSaved ? 'heart' : 'heart-outline'}
                size={16}
                color={item.isSaved ? '#EC4899' : '#8B5CF6'}
              />
              <Text style={[styles.actionBtnText, item.isSaved && { color: '#EC4899' }]}>
                {item.isSaved ? 'Saved' : 'Save'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  historyCardContainer: {
    marginBottom: 16,
  },
  historyDate: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B7280',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  historyCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  historyLayout: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageGrid: {
    width: 90,
    height: 90,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  outfitThumb: {
    width: 42,
    height: 42,
    borderRadius: 10,
    marginBottom: 6,
    backgroundColor: '#F3F4F6',
  },
  historyInfo: {
    flex: 1,
    marginLeft: 12,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  occasionBadge: {
    backgroundColor: '#F5F3FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginRight: 6,
  },
  occasionText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#8B5CF6',
  },
  weatherBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FDF2F8',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    marginRight: 6,
  },
  weatherText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#8B5CF6',
    marginLeft: 4,
  },
  moreBtn: {
    marginLeft: 'auto',
  },
  outfitDesc: {
    fontSize: 13,
    color: '#4B5563',
    lineHeight: 18,
    marginBottom: 10,
  },
  historyActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtnOutline: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B5CF6',
    marginLeft: 4,
  },
});

export default HistoryCard;
