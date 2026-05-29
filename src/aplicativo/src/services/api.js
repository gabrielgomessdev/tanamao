import Constants from 'expo-constants';

const getHostIp = () => {
  const hostUri = Constants.expoConfig?.hostUri;
  return hostUri ? hostUri.split(':')[0] : 'localhost';
};

//export const API_URL = `http://${getHostIp()}:10000`;
export const API_URL = `http://192.168.2.36:3000`;
