import { View, Image, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

export default function HomeHeader() {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <Image
        style={styles.logo}
        source={require('../../images/logo-full.png')}
      />

      <TouchableOpacity
        style={styles.avatarButton}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('MeuPerfil')}
      >
        <Image
          style={styles.avatarImage}
          source={require('../../images/Doce_Beaga_Logo.png')}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingBlock: 18,
  },
  logo: {
    width: 114,
    height: 28,
    resizeMode: 'contain',
  },
  avatarButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#E5E5E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
});
