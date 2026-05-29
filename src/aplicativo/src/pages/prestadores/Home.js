import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import Titulo from '../../components/Titulo';
import Header from '../../components/Header';

const Home = () => {
  const navigation = useNavigation();

  return (
    <ScrollView style={styles.container}>
      <Header />
      <Titulo title="Home" />
      <Text style={styles.welcomeText}>Olá, prestador! Seja bem-vindo à tela "Home".</Text>
      <Text style={styles.descriptionText}>
        Aqui você terá acesso a atalhos para facilitar sua gestão, além de uma
        barra de busca em todo o aplicativo e análises sobre os seus clientes e
        produtos.
      </Text>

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
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F9',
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
  cardDescription: {
    fontSize: 12,
    color: '#5B6470',
    lineHeight: 18,
    fontFamily: 'Poppins_400Regular',
  },
});

export default Home;