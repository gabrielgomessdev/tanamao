import { Platform } from 'react-native';
import Constants from 'expo-constants';

const getHostIp = () => {
  const hostUri =
    Constants.expoConfig?.hostUri ||
    Constants.manifest?.debuggerHost ||
    Constants.manifest?.hostUri;

  const host = hostUri ? hostUri.split(':')[0] : 'localhost';

  if (Platform.OS === 'android' && (host === 'localhost' || host === '127.0.0.1')) {
    return '10.0.2.2';
  }

  return host;
};

export const API_URL = `https://pmv-ads-2026-1-e3-proj-mov-t1-t1grupo4.onrender.com`;
console.log('[API_URL]', API_URL);
