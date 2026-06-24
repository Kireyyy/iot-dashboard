import { Colors } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import sensorService from '@/services/sensorService';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';

interface SensorDisplayData {
  id: string;
  recordId?: string;
  sequence?: number;
  temperature: number;
  humidity: number;
  gas: number;
  timestamp?: any;
}

export default function MonitoringScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const { logout } = useAuth();
  const router = useRouter(); 
  const [sensorData, setSensorData] = useState<SensorDisplayData[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [chartData, setChartData] = useState<SensorDisplayData[]>([]);
  const unsubscribeRef = useRef<(() => void) | null>(null);

  // Fetch initial data and subscribe to updates
  useEffect(() => {
    fetchSensorData();

    // Subscribe to real-time data
    unsubscribeRef.current = sensorService.subscribeToLatestData(
      (data: any) => {
        const formattedData = data.map((item: any) => ({
          id: item.id,
          recordId: item.recordId ?? item.id,
          sequence: item.sequence,
          temperature: Number(item.temperature) || 0,
          humidity: Number(item.humidity) || 0,
          gas: Number(item.gas ?? item.gas_value ?? item.co2) || 0,
          timestamp: item.timestamp,
        }));
        setSensorData(formattedData);
        setChartData(formattedData.slice(-10)); // Keep last 10 data points for chart
      },
      5000 // Update every 5 seconds
    );

    return () => {
      if (unsubscribeRef.current) {
        unsubscribeRef.current();
      }
    };
  }, []);

  const fetchSensorData = async () => {
    try {
      setLoading(true);
      const data: any = await sensorService.getLatestSensors();
      const formattedData = data.map((item: any) => ({
        id: item.id,
        recordId: item.recordId ?? item.id,
        sequence: item.sequence,
        temperature: Number(item.temperature) || 0,
        humidity: Number(item.humidity) || 0,
        gas: Number(item.gas ?? item.gas_value ?? item.co2) || 0,
        timestamp: item.timestamp,
      }));
      setSensorData(formattedData);
      setChartData(formattedData.slice(-10));
    } catch (error) {
      console.error('Error fetching sensor data:', error);
      Alert.alert('Error', 'Failed to fetch sensor data. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchSensorData();
    setRefreshing(false);
  };

  // [DIUBAH] Logika handleLogout yang mendukung Web dan Mobile secara optimal
  const handleLogout = async () => {
    if (Platform.OS === 'web') {
      const isConfirmed = window.confirm('Are you sure you want to logout?');
      if (isConfirmed) {
        try {
          await logout();
          router.replace('/login'); // Memastikan transisi navigasi web
        } catch (error) {
          console.error('Logout error:', error);
          window.alert('Failed to logout');
        }
      }
      return; 
    }

    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          try {
            await logout();
            router.replace('/login'); // Memastikan transisi navigasi mobile
          } catch (error) {
            console.error('Logout error:', error);
            Alert.alert('Error', 'Failed to logout');
          }
        },
      },
    ]);
  };

  const getSensorValue = (data: SensorDisplayData, key: keyof SensorDisplayData) => {
    const value = data[key];
    if (typeof value === 'number') {
      return value.toFixed(1);
    }
    return value || 'N/A';
  };

  const prepareChartDataForKey = (key: keyof SensorDisplayData, color: string) => {
    const values = chartData.map(d => (typeof d[key] === 'number' ? d[key] : 0));
    const labels = chartData.map((_, i) => i.toString());

    return {
      labels: labels.length > 0 ? labels : ['0'],
      datasets: [
        {
          data: values.length > 0 ? values : [0],
          color: () => color,
          strokeWidth: 2,
        },
      ],
    };
  };

  const prepareChartData = () => prepareChartDataForKey('temperature', '#FF8C00');

  const renderTrendChart = (title: string, key: keyof SensorDisplayData, color: string) => (
    <View style={[styles.chartContainer, { backgroundColor: colors.card }]}> 
      <Text style={[styles.chartTitle, { color: colors.text }]}>{title}</Text>
      {chartData.length > 0 ? (
        <LineChart
          data={prepareChartDataForKey(key, color)}
          width={Dimensions.get('window').width - 40}
          height={200}
          chartConfig={{
            backgroundGradientFrom: colors.card,
            backgroundGradientTo: colors.card,
            color: () => colors.secondary,
            labelColor: () => '#999',
            strokeWidth: 2,
            propsForLabels: {
              fontSize: 10,
            },
            style: {
              borderRadius: 10,
            },
          }}
          bezier
          style={{
            marginVertical: 8,
            borderRadius: 10,
          }}
        />
      ) : (
        <Text style={{ color: '#999', textAlign: 'center', paddingVertical: 40 }}>
          No data available
        </Text>
      )}
    </View>
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.primary }]}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={colors.secondary}
        />
      }>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, { color: colors.text }]}>
            Real-time Monitoring
          </Text>
          <Text style={[styles.time, { color: '#999' }]}>
            {new Date().toLocaleTimeString()}
          </Text>
        </View>
        
        {/* [DIUBAH] Menggunakan Pressable agar kompatibel dengan Web tanpa peringatan */}
        <Pressable
          onPress={handleLogout}
          style={({ pressed }) => [
            styles.logoutBtn,
            { 
              borderColor: colors.secondary,
              opacity: pressed ? 0.6 : 1 // Memberikan feedback visual saat ditekan
            }
          ]}>
          <Text style={[styles.logoutBtnText, { color: colors.secondary }]}>
            Logout
          </Text>
        </Pressable>
      </View>

      {loading && sensorData.length === 0 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.secondary} />
          <Text style={[styles.loadingText, { color: colors.text }]}>
            Loading sensor data...
          </Text>
        </View>
      ) : (
        <>
          {/* Status Cards */}
          <View style={styles.statusGrid}>
            <SensorCard
              title="Temperature"
              value={getSensorValue(sensorData[0] || {}, 'temperature')}
              unit="°C"
              icon="🌡️"
              colors={colors}
            />
            <SensorCard
              title="Humidity"
              value={getSensorValue(sensorData[0] || {}, 'humidity')}
              unit="%"
              icon="💧"
              colors={colors}
            />
            <SensorCard
              title="Gas (MQ2)"
              value={getSensorValue(sensorData[0] || {}, 'gas')}
              unit="ADC"
              icon="💨"
              colors={colors}
            />
            <SensorCard
              title="Data Points"
              value={sensorData.length.toString()}
              unit=""
              icon="📊"
              colors={colors}
            />
          </View>

          {renderTrendChart('Temperature Trend (Last 10 readings)', 'temperature', '#FF8C00')}
          {renderTrendChart('Humidity Trend (Last 10 readings)', 'humidity', '#1E90FF')}
          {renderTrendChart('Gas Trend (Last 10 readings)', 'gas', '#8A2BE2')}

          {/* Last Updated */}



          {/* Last Updated */}
          <View style={[styles.lastUpdated, { backgroundColor: colors.card }]}>
            <Text style={[styles.lastUpdatedText, { color: '#999' }]}>
              Last updated: {new Date().toLocaleTimeString()}
            </Text>
            <View style={[styles.indicator, { backgroundColor: '#4CAF50' }]} />
          </View>
        </>
      )}
    </ScrollView>
  );
}

// Sensor Card Component
const SensorCard = ({ title, value, unit, icon, colors }: any) => (
  <View style={[styles.card, { backgroundColor: colors.card }]}>
    <Text style={[styles.cardIcon, { fontSize: 32 }]}>{icon}</Text>
    <Text style={[styles.cardTitle, { color: '#999' }]}>{title}</Text>
    <View style={styles.cardValueContainer}>
      <Text style={[styles.cardValue, { color: colors.secondary }]}>{value}</Text>
      <Text style={[styles.cardUnit, { color: colors.secondary }]}>{unit}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  time: {
    fontSize: 12,
    fontWeight: '500',
  },
  logoutBtn: {
    borderWidth: 1.5,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  logoutBtnText: {
    fontSize: 12,
    fontWeight: '600',
  },
  loadingContainer: {
    height: 400,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
  },
  statusGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    paddingVertical: 16,
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardIcon: {
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 11,
    fontWeight: '500',
    marginBottom: 8,
  },
  cardValueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  cardValue: {
    fontSize: 20,
    fontWeight: '700',
  },
  cardUnit: {
    fontSize: 12,
    marginLeft: 4,
    fontWeight: '600',
  },
  chartContainer: {
    marginHorizontal: 20,
    marginVertical: 16,
    borderRadius: 12,
    padding: 16,
  },
  chartTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
  },
  lastUpdated: {
    marginHorizontal: 20,
    marginVertical: 16,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  lastUpdatedText: {
    fontSize: 12,
    fontWeight: '500',
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});