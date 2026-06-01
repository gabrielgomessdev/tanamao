import React from 'react';
import { View, Text, StyleSheet, Image, ActivityIndicator } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';

import {
  useFonts,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_300Light,
  Poppins_700Bold,
  Poppins_800ExtraBold,
  Poppins_600SemiBold,
} from '@expo-google-fonts/poppins';

import { Provider } from 'react-native-paper';

import Main from './src/navigations/Main';

const originalWarn = console.warn;
console.warn = (message, ...args) => {
  if (message.includes('VirtualizedLists should never be nested')) return;
  originalWarn(message, ...args);
};

const App = () => {
  const [fontsLoaded] = useFonts({
    Poppins_300Light,
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
    Poppins_800ExtraBold,
  });

  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!fontsLoaded || loading) {
    return (
      <View style={styles.splash}>
        <View style={styles.logoContainer}>
          <Image
            source={require('./src/images/logo-splash.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>Tá na Mão!</Text>

        <ActivityIndicator
          size="small"
          color="#fff"
          style={{ marginTop: 10 }}
        />
      </View>
    );
  }

  return (
    <Provider>
      <NavigationContainer>
        <Main />
      </NavigationContainer>
    </Provider>
  );
};

export default App;

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: '#093A6B',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    width: 210,
    height: 210,
  },

  logoContainer: {
    width: 130,
    height: 130,
    borderRadius: 30,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    color: '#fff',
    fontSize: 28,
    fontFamily: 'Poppins_700Bold',
    marginTop: 10,
  },
});
