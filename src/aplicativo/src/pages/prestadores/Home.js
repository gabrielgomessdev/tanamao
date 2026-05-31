import React, {useEffect, useState} from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';


import HomeHeader from '../../components/home/HomeHeader';

const Home = () => {
  const navigation = useNavigation();
  
  const [usuario, setUsuario] = useState({});

  useEffect(() => {
      carregarDados();
    }, []);

  const carregarDados = async () => {
  try {
    const storage = await AsyncStorage.getItem('@usuario');

    if (!storage) {
      navigation.replace('Login');
      return;
    }

    const userLogado = JSON.parse(storage);

    const response = await fetch(
      `http://pmv-ads-2026-1-e3-proj-mov-t1-t1grupo4.onrender.com/usuarios/${userLogado.id}`
    );

    const usuarioAPI = await response.json();

    setUsuario(usuarioAPI);
  } catch (error) {
    console.error('Erro ao buscar dados do usuário:', error);
  }
};

  return (
    <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        <HomeHeader />
        <View style={styles.welcomeBlock}>
          <Text style={styles.welcomeTitle}>Boas-vindas, {usuario.nome || 'prestador'}!</Text>
          <Text style={styles.welcomeSubtitle}>
            Aqui você pode gerenciar seus serviços e produtos com rapidez.
          </Text>
        </View>

        <View style={styles.optionsContainer}>
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('HomePrestador', {
            screen: 'SelecionarTipoCadastro'
          })}
          activeOpacity={0.8}
        >
          <View style={styles.cardIcon}>
            <Ionicons name="add-circle-outline" size={32} color="#1976D2" />
          </View>
          <View style={styles.cardText}>
            <Text style={styles.cardTitle}>Cadastrar</Text>
            <Text style={styles.cardDescription}>
              Cadastre um novo serviço ou produto
            </Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={20} color="#9CA3AF" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('SelecionarServico')}
          activeOpacity={0.8}
        >
          <View style={styles.cardIcon}>
            <Ionicons name="construct-outline" size={32} color="#1976D2" />
          </View>
          <View style={styles.cardText}>
            <Text style={styles.cardTitle}>Editar Serviço</Text>
            <Text style={styles.cardDescription}>
              Atualize informações de seus serviços
            </Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={20} color="#9CA3AF" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('SelecionarProduto')}
          activeOpacity={0.8}
        >
          <View style={styles.cardIcon}>
            <Ionicons name="cube-outline" size={32} color="#1976D2" />
          </View>
          <View style={styles.cardText}>
            <Text style={styles.cardTitle}>Editar Produto</Text>
            <Text style={styles.cardDescription}>
              Atualize informações de seus produtos
            </Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={20} color="#9CA3AF" />
        </TouchableOpacity>
      </View>
    </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: 42,
    paddingBottom: 32,
  },
  welcomeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1D1D1D',
    marginHorizontal: 20,
    marginTop: 12,
    fontFamily: 'Poppins_700Bold',
  },
  descriptionText: {
    fontSize: 14,
    color: '#5B6470',
    marginHorizontal: 20,
    marginTop: 8,
    marginBottom: 20,
    lineHeight: 21,
    fontFamily: 'Poppins_400Regular',
  },
  optionsContainer: {
    paddingHorizontal: 20,
    gap: 12,
    paddingBottom: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#DCE5F0',
    gap: 12,
  },
  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#EBF3FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardText: {
    flex: 1,
    gap: 2,
  },
  cardTitle: {
    fontSize: 15,
    color: '#1D1D1D',
    fontFamily: 'Poppins_700Bold',
  },
  welcomeBlock: {
    paddingTop: 24,
    paddingBottom: 16,
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1D1D1D',
    fontFamily: 'Poppins_600SemiBold',
    marginBottom: 6,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: '#5B6470',
    lineHeight: 21,
    fontFamily: 'Poppins_400Regular',
  },
  cardDescription: {
    fontSize: 12,
    color: '#5B6470',
    lineHeight: 18,
    fontFamily: 'Poppins_400Regular',
  },
});

export default Home;