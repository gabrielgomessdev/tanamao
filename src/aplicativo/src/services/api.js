import Constants from 'expo-constants';

const getHostIp = () => {
  const hostUri = Constants.expoConfig?.hostUri;
  return hostUri ? hostUri.split(':')[0] : 'localhost';
};

//export const API_URL = `http://${getHostIp()}:10000`;
export const API_URL = `https://pmv-ads-2026-1-e3-proj-mov-t1-t1grupo4.onrender.com`;
