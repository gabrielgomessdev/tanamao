import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { API_URL } from '../../services/api';

export default function HomeHeader() {
  const navigation = useNavigation<any>();

  const [foto, setFoto] = useState<string | null>(null);

  useEffect(() => {
    carregarFoto();
  }, []);

  const carregarFoto = async () => {
    try {
      const storage = await AsyncStorage.getItem('@usuario');

      if (!storage) return;

      const userLogado = JSON.parse(storage);

      const responseUsuario = await axios.get(
        `${API_URL}/usuarios/${userLogado.id}`
      );

      const usuarioBase = responseUsuario.data;

      let fotoFinal = null;

      if (usuarioBase.tipo === 'cliente') {
        const res = await axios.get(
          `${API_URL}/clientes?id_usuario=${usuarioBase.id}`
        );

        fotoFinal = res.data[0]?.foto || null;
      }

      if (usuarioBase.tipo === 'prestador') {
        const res = await axios.get(
          `${API_URL}/prestadores?id_usuario=${usuarioBase.id}`
        );

        fotoFinal = res.data[0]?.foto || null;
      }

      setFoto(fotoFinal);
    } catch (error) {
      console.log(error);
    }
  };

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
          source={
            foto
              ? { uri: foto }
              : require('../../images/shop.jpg')
          }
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
    paddingVertical: 18,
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
