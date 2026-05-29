import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

import HomeHeader from '../../components/home/HomeHeader';
import BotaoOpcoes from '../../components/BotaoOpcoes';
import { Ionicons } from '@expo/vector-icons';

import { useNavigation } from '@react-navigation/native';

const Negocio = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.page}>
      <View style={styles.fixedHeader}>
        <View style={styles.headerContent}>
          <HomeHeader />
        </View>

        <View style={styles.titleContainer}>
          <Text style={styles.title}>
            Meu negócio
          </Text>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}>
        <View style={styles.introCard}>
          <View style={styles.introIcon}>
            <Ionicons name="briefcase-outline" size={22} color="#1976D2" />
          </View>

          <View style={styles.introContent}>
            <Text style={styles.introTitulo}>Gerencie seu negócio</Text>

            <Text style={styles.introSubtitulo}>
              Centralize clientes, financeiro, estoque, produtos e relatórios em
              um único painel.
            </Text>
          </View>
        </View>

        <BotaoOpcoes
          titulo="Estoque"
          opcoes={[
            {
              label: 'Gerenciar estoque',
              onPress: () => navigation.navigate('Estoque'),
            },
            {
              label: 'Locais de Estoque',
              onPress: () => navigation.navigate('LocaisEstoque'),
            },
            {
              label: 'Histórico de Movimentações',
              onPress: () => navigation.navigate('HistoricoMovimentacoes'),
            },
          ]}
        />

        <BotaoOpcoes
          titulo="Produto"
          opcoes={[
            {
              label: 'Cadastrar produtos',
              onPress: () => navigation.navigate('CadastroProduto'),
            },
            {
              label: 'Gerenciar produtos',
              onPress: () => navigation.navigate('SelecionarProduto'),
            },
          ]}
        />

        <BotaoOpcoes
          titulo="Serviço"
          opcoes={[
            {
              label: 'Cadastrar serviços',
              onPress: () => navigation.navigate('CadastroServico'),
            },
            {
              label: 'Gerenciar serviços',
              onPress: () => navigation.navigate('SelecionarServico'),
            },
          ]}
        />

        <BotaoOpcoes
          titulo="Relatórios"
          opcoes={[{ label: '', onPress: () => navigation.navigate('') }]}
        />

        <BotaoOpcoes
          titulo="Gerenciamento"
          opcoes={[
            {
              label: 'Financeiro',
              onPress: () => navigation.navigate('Gerenciamento'),
            },
          ]}
        />

        <BotaoOpcoes
          titulo="Pessoas"
          opcoes={[
            { label: 'Clientes', onPress: () => navigation.navigate('Clientes') },
            { label: 'Fornecedores', onPress: () => navigation.navigate('Fornecedores') },
          ]}
        />
      </ScrollView>
    </View>
  );
};

export default Negocio;

const styles = StyleSheet.create({
  container: {
    padding: 10,
    paddingBottom: 30,
  },
  introCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#DCE5F0',
    padding: 18,
    marginTop: 18,
    marginBottom: 14,
  },

  page: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  fixedHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 999,
    backgroundColor: '#FFFFFF',
  },

  headerContent: {
    paddingHorizontal: 24,
    paddingTop: 42,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
  },

  titleContainer: {
    width: '100%',
    backgroundColor: '#00A2AD',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },

  container: {
    paddingTop: 220,
    paddingHorizontal: 10,
    paddingBottom: 30,
  },

  introIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  introContent: {
    flex: 1,
  },

  introTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 4,
  },

  introSubtitulo: {
    fontSize: 13,
    lineHeight: 20,
    color: '#64748B',
  },
});
