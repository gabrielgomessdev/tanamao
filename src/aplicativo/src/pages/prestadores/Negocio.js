import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

import Titulo from '../../components/Titulo';
import Header from '../../components/Header';
import BotaoOpcoes from '../../components/BotaoOpcoes';

import { useNavigation } from '@react-navigation/native';

const Negocio = () => {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1 }}>
      <Header />
      <Titulo title="Meu negócio" />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}>
        
        <View style={styles.introCard}>
          <Text style={styles.introTitulo}>⚙️ Gerencie seu negócio</Text>

          <Text style={styles.introSubtitulo}>
            Centralize a gestão do seu negócio: clientes, financeiro, estoque,
            produtos e relatórios em um único painel.
          </Text>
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
              label: 'Gerenciar produtos',
              onPress: () => navigation.navigate('CadastroServicoProduto'),
            },
          ]}
        />

        <BotaoOpcoes
          titulo="Serviço"
          opcoes={[
            {
              label: 'Gerenciar serviços',
              onPress: () => navigation.navigate('CadastroServicoProduto'),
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
            { label: 'Clientes', onPress: () => navigation.navigate('') },
            { label: 'Fornecedores', onPress: () => navigation.navigate('') },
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
    backgroundColor: '#006fcc',
    padding: 15,
    borderRadius: 12,
    marginTop: 15,
    marginBottom: 15,
  },

  introTitulo: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  introSubtitulo: {
    color: '#D6E4F0',
    marginTop: 5,
    fontSize: 13,
    lineHeight: 18,
  },
});
