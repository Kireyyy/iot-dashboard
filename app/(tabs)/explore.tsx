import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import sensorService, { SensorData } from '@/services/sensorService';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function DataLoggingScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const [sensorData, setSensorData] = useState<SensorData[]>([]);
  const [filteredData, setFilteredData] = useState<SensorData[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'temperature' | 'humidity' | 'gas'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'temperature'>('newest');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchAllData();
  }, []);

  useEffect(() => {
    applyFiltersAndSort();
  }, [sensorData, searchQuery, filterType, sortBy]);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const data = await sensorService.getLatestSensors();
      setSensorData(data);
    } catch (error) {
      console.error('Error fetching data:', error);
      Alert.alert('Error', 'Failed to fetch historical data');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchAllData();
    setRefreshing(false);
  };

  const applyFiltersAndSort = () => {
    let filtered = [...sensorData];

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(item =>
        item.recordId?.toLowerCase().includes(query) ||
        item.id?.toLowerCase().includes(query)
      );
    }

    // Apply type filter
    if (filterType === 'temperature') {
      filtered = filtered.filter(item => item.temperature && item.temperature > 0);
    } else if (filterType === 'humidity') {
      filtered = filtered.filter(item => item.humidity && item.humidity > 0);
    } else if (filterType === 'gas') {
      filtered = filtered.filter(
        item => item.gas !== undefined || item.gas_value !== undefined || item.co2 !== undefined
      );
    }

    // Apply sorting
    if (sortBy === 'newest') {
      filtered.sort((a, b) => (b.sequence || 0) - (a.sequence || 0));
    } else if (sortBy === 'oldest') {
      filtered.sort((a, b) => (a.sequence || 0) - (b.sequence || 0));
    } else if (sortBy === 'temperature') {
      filtered.sort((a, b) => (b.temperature || 0) - (a.temperature || 0));
    }

    setFilteredData(filtered);
  };

  const renderDataRow = (item: SensorData) => (
    <View style={[styles.dataRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.dataCell}>
        <Text style={[styles.cellLabel, { color: '#999' }]}>ID</Text>
        <Text style={[styles.cellValue, { color: colors.secondary }]}>
          {item.recordId || item.id}
        </Text>
      </View>
      <View style={styles.dataCell}>
        <Text style={[styles.cellLabel, { color: '#999' }]}>Temperature</Text>
        <Text style={[styles.cellValue, { color: colors.text }]}>
          {(item.temperature || 0).toFixed(1)}°C
        </Text>
      </View>
      <View style={styles.dataCell}>
        <Text style={[styles.cellLabel, { color: '#999' }]}>Humidity</Text>
        <Text style={[styles.cellValue, { color: colors.text }]}>
          {(item.humidity || 0).toFixed(1)}%
        </Text>
      </View>
      <View style={styles.dataCell}>
        <Text style={[styles.cellLabel, { color: '#999' }]}>Gas</Text>
        <Text style={[styles.cellValue, { color: colors.text }]}>\
          {((item.gas ?? item.gas_value ?? item.co2) || 0).toFixed(0)} ppm
        </Text>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.primary }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Data Logs</Text>
        <Text style={[styles.headerSub, { color: '#999' }]}>
          {filteredData.length} records found
        </Text>
      </View>

      {/* Search and Filter Bar */}
      <View style={[styles.searchContainer, { backgroundColor: colors.card }]}>
        <TextInput
          style={[
            styles.searchInput,
            { backgroundColor: colors.primary, borderColor: colors.secondary, color: colors.text },
          ]}
          placeholder="Search by ID..."
          placeholderTextColor="#666"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <TouchableOpacity
          onPress={() => setShowFilters(!showFilters)}
          style={[styles.filterBtn, { backgroundColor: colors.secondary }]}>
          <Text style={[styles.filterBtnText, { color: colors.primary }]}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* Filter Panel */}
      {showFilters && (
        <View style={[styles.filterPanel, { backgroundColor: colors.card, borderColor: colors.secondary }]}>
          {/* Type Filter */}
          <View style={styles.filterGroup}>
            <Text style={[styles.filterLabel, { color: colors.text }]}>Filter by Type:</Text>
            <View style={styles.filterOptions}>
              {['all', 'temperature', 'humidity', 'gas'].map(type => (
                <TouchableOpacity
                  key={type}
                  onPress={() => setFilterType(type as any)}
                  style={[
                    styles.filterOption,
                    filterType === type && { backgroundColor: colors.secondary },
                  ]}>
                  <Text
                    style={[
                      styles.filterOptionText,
                      { color: filterType === type ? colors.primary : colors.text },
                    ]}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Sort Filter */}
          <View style={styles.filterGroup}>
            <Text style={[styles.filterLabel, { color: colors.text }]}>Sort by:</Text>
            <View style={styles.filterOptions}>
              {['newest', 'oldest', 'temperature'].map(sort => (
                <TouchableOpacity
                  key={sort}
                  onPress={() => setSortBy(sort as any)}
                  style={[
                    styles.filterOption,
                    sortBy === sort && { backgroundColor: colors.secondary },
                  ]}>
                  <Text
                    style={[
                      styles.filterOptionText,
                      { color: sortBy === sort ? colors.primary : colors.text },
                    ]}>
                    {sort.charAt(0).toUpperCase() + sort.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      )}

      {/* Data List */}
      {loading && filteredData.length === 0 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.secondary} />
          <Text style={[styles.loadingText, { color: colors.text }]}>
            Loading historical data...
          </Text>
        </View>
      ) : filteredData.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: colors.text }]}>No data found</Text>
          <Text style={[styles.emptySubtext, { color: '#999' }]}>
            Try adjusting your filters
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredData}
          keyExtractor={(item, index) => `${item.id}-${index}`}
          renderItem={({ item }) => renderDataRow(item)}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.secondary}
            />
          }
        />
      )}

      {/* Summary Stats */}
      {filteredData.length > 0 && (
        <View style={[styles.statsContainer, { backgroundColor: colors.card }]}>
          <StatItem
            label="Avg Temp"
            value={`${(
              filteredData.reduce((sum, item) => sum + (item.temperature || 0), 0) /
              filteredData.length
            ).toFixed(1)}°C`}
            colors={colors}
          />
          <StatItem
            label="Avg Humidity"
            value={`${(
              filteredData.reduce((sum, item) => sum + (item.humidity || 0), 0) /
              filteredData.length
            ).toFixed(1)}%`}
            colors={colors}
          />
          <StatItem
            label="Max Temp"
            value={`${Math.max(...filteredData.map(item => item.temperature || 0)).toFixed(1)}°C`}
            colors={colors}
          />
        </View>
      )}
    </View>
  );
}

const StatItem = ({ label, value, colors }: any) => (
  <View style={styles.statItem}>
    <Text style={[styles.statLabel, { color: '#999' }]}>{label}</Text>
    <Text style={[styles.statValue, { color: colors.secondary }]}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  headerSub: {
    fontSize: 12,
    fontWeight: '500',
  },
  searchContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginVertical: 12,
    borderRadius: 10,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    marginRight: 8,
  },
  filterBtn: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterBtnText: {
    fontSize: 18,
  },
  filterPanel: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  filterGroup: {
    marginBottom: 12,
  },
  filterLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
  },
  filterOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterOption: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#FF8C00',
  },
  filterOptionText: {
    fontSize: 11,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 12,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  dataRow: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 12,
    padding: 12,
    justifyContent: 'space-between',
  },
  dataCell: {
    flex: 1,
    alignItems: 'center',
  },
  cellLabel: {
    fontSize: 10,
    fontWeight: '600',
    marginBottom: 4,
  },
  cellValue: {
    fontSize: 12,
    fontWeight: '700',
  },
  statsContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginVertical: 16,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 16,
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '700',
  },
});
