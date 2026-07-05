import React from 'react';
import { StyleSheet, View, TextInput, TouchableOpacity, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface SearchBarProps {
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ placeholder = 'Search by occasion, weather or items...' }) => (
  <View style={styles.searchContainer}>
    <View style={styles.searchBar}>
      <MaterialCommunityIcons name="magnify" size={20} color="#9CA3AF" />
      <TextInput
        placeholder={placeholder}
        style={styles.searchInput}
        placeholderTextColor="#9CA3AF"
      />
    </View>
    <TouchableOpacity style={styles.filterBtn}>
      <MaterialCommunityIcons name="filter-variant" size={20} color="#8B5CF6" />
      <Text style={styles.filterBtnText}>Filters</Text>
    </TouchableOpacity>
    <TouchableOpacity style={styles.sortBtn}>
      <Text style={styles.sortBtnText}>Newest</Text>
      <MaterialCommunityIcons name="chevron-down" size={18} color="#8B5CF6" />
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 13,
    color: '#111827',
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
  },
  filterBtnText: {
    marginLeft: 4,
    fontSize: 12,
    fontWeight: '700',
    color: '#8B5CF6',
  },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
  },
  sortBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B5CF6',
    marginRight: 2,
  },
});

export default SearchBar;
