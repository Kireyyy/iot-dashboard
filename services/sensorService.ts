import axios, { AxiosError } from 'axios';
import { Platform } from 'react-native';

// 1. KONFIGURASI JARINGAN
// GANTI '10.61.42.64' DENGAN IPv4 ADDRESS LAPTOP/KOMPUTER ANDA!
// Pastikan HP dan laptop berada di jaringan Wi-Fi yang sama.
const LOCAL_IP_URL = 'http://10.61.42.64:3000/api';

const envApiUrl = process.env.EXPO_PUBLIC_API_URL;
const isNativeLocalhostUrl =
  Platform.OS !== 'web' &&
  typeof envApiUrl === 'string' &&
  /^(https?:\/\/)?(localhost|127\.0\.0\.1|0\.0\.0\.0)/i.test(envApiUrl);

const API_BASE_URL = !envApiUrl || isNativeLocalhostUrl ? LOCAL_IP_URL : envApiUrl;

if (__DEV__) {
  if (isNativeLocalhostUrl) {
    console.warn(
      `[sensorService] EXPO_PUBLIC_API_URL is localhost on native device; using LOCAL_IP_URL instead: ${LOCAL_IP_URL}`
    );
  }
  console.log(`[sensorService] API_BASE_URL=${API_BASE_URL} (Platform=${Platform.OS})`);
}

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // Timeout 10 detik. Memaksa axios berhenti jika server tidak merespons
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface SensorData {
  id: string;
  recordId: string;
  sequence: number;
  temperature?: number;
  humidity?: number;
  pressure?: number;
  co2?: number;
  gas_value?: number;
  gas?: number;
  light?: number;
  timestamp: string;
  createdAt: string;
}

const normalizeSensorItem = (item: any): SensorData => {
  const rawGas = item.gas ?? item.gas_value ?? item.co2;
  return {
    id: item.id,
    recordId: item.recordId ?? item.id,
    sequence: item.sequence,
    temperature: item.temperature !== undefined ? Number(item.temperature) : undefined,
    humidity: item.humidity !== undefined ? Number(item.humidity) : undefined,
    pressure: item.pressure !== undefined ? Number(item.pressure) : undefined,
    co2: item.co2 !== undefined ? Number(item.co2) : undefined,
    gas_value: item.gas_value !== undefined ? Number(item.gas_value) : undefined,
    gas: rawGas !== undefined ? Number(rawGas) : undefined,
    light: item.light !== undefined ? Number(item.light) : undefined,
    timestamp: item.timestamp,
    createdAt: item.createdAt,
  };
};

const handleApiError = (error: unknown, context: string) => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError;
    if (axiosError.code === 'ECONNABORTED') {
      console.warn(`[${context}] Timeout: Server terlalu lama merespons (> 10s).`);
    } else if (!axiosError.response) {
      console.warn(`[${context}] Network Error: Gagal menghubungi server. Pastikan IP valid dan HP di jaringan yang sama.`);
    } else {
      console.warn(`[${context}] Server Error (${axiosError.response.status}):`, axiosError.response.data);
    }
  } else {
    console.error(`[${context}] Unexpected Error:`, error);
  }
};

export const sensorService = {
  // Fetch latest sensor data
  async getLatestSensors(): Promise<SensorData[]> {
    try {
      const response = await apiClient.get('/sensors');
      return (response.data?.data || []).map(normalizeSensorItem);
    } catch (error) {
      handleApiError(error, 'getLatestSensors');
      // Melempar error dengan pesan yang lebih bersahabat untuk ditangkap UI
      throw new Error('Gagal mengambil data sensor terbaru. Periksa koneksi jaringan Anda.');
    }
  },

  // Fetch sensor data within date range
  async getSensorsByDateRange(startDate: string, endDate: string): Promise<SensorData[]> {
    try {
      const response = await apiClient.get('/sensors', {
        params: { startDate, endDate },
      });
      return (response.data?.data || []).map(normalizeSensorItem);
    } catch (error) {
      handleApiError(error, 'getSensorsByDateRange');
      throw new Error('Gagal mengambil data riwayat sensor.');
    }
  },

  // Fetch aggregated data for charts
  async getAggregatedData(period: 'hour' | 'day' | 'week' = 'hour'): Promise<any> {
    try {
      const response = await apiClient.get('/sensors/aggregated', {
        params: { period },
      });
      return response.data?.data || [];
    } catch (error) {
      handleApiError(error, 'getAggregatedData');
      throw new Error('Gagal mengambil data agregasi.');
    }
  },


  subscribeToLatestData(callback: (data: SensorData[]) => void, interval: number = 5000) {
    let isRequestInProgress = false; // Mencegah penumpukan request jika server lambat

    const intervalId = setInterval(async () => {
      // Jika request sebelumnya belum selesai, lewati siklus ini
      if (isRequestInProgress) return; 

      try {
        isRequestInProgress = true;
        const data = await this.getLatestSensors();
        callback(data);
      } catch (error) {
        // Alih-alih console.error yang bisa membuat mobile web crash, gunakan console.warn
        console.warn('[Subscription] Percobaan pengambilan data gagal, akan mencoba lagi di siklus berikutnya...');
        // Opsional: Anda bisa mengirim array kosong callback([]) di sini 
        // jika ingin UI secara otomatis menampilkan indikator "data terputus"
      } finally {
        isRequestInProgress = false; // Bebaskan kunci untuk siklus berikutnya
      }
    }, interval);

    // Return unsubscribe function
    return () => clearInterval(intervalId);
  },
};

export default sensorService;