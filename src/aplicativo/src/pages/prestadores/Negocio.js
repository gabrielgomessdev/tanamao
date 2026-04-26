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
        showsVerticalScrollIndicator={false}
      >
        <Text>
          Olá, prestador! Seja bem-vindo à tela "Meu Negócio".
        </Text>

        <Text>
          Aqui você terá acesso a configurações gerais do seu negócio,
          voltados à exibição ao usuário.
        </Text>

        <BotaoOpcoes
          titulo="Estoque"
          opcoes={[
            { label: 'Gerenciar estoque', onPress: () => navigation.navigate('Estoque') },
            { label: 'Locais de Estoque', onPress: () => navigation.navigate('LocaisEstoque') },
            { label: 'Histórico de Movimentações', onPress: () => console.log('Listar') },
          ]}
        />

        <BotaoOpcoes
          titulo="Produto"
          opcoes={[
            { label: 'Gerenciar produtos', onPress: () => navigation.navigate('CadastroServicoProduto') },
          ]}
        />

        <BotaoOpcoes
          titulo="Serviço"
          opcoes={[
            { label: 'Gerenciar serviços', onPress: () => navigation.navigate('CadastroServicoProduto') },
          ]}
        />

        <BotaoOpcoes
          titulo="Relatórios"
          opcoes={[
            { label: '', onPress: () => navigation.navigate('') },
          ]}
        />

        <BotaoOpcoes
          titulo="Gerenciamento"
          opcoes={[
            { label: 'Financeiro', onPress: () => navigation.navigate('Gerenciamento') },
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
});