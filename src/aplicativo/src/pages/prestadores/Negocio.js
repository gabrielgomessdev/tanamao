import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';


import Titulo from '../../components/Titulo';
import Header from '../../components/Header';
import BotaoOpcoes from '../../components/BotaoOpcoes';
import LocalEstoque from '../../components/LocalEstoque';

import { useNavigation } from '@react-navigation/native';

const Negocio = () => {
  
const [modalVisible, setModalVisible] = useState(false);
const navigation = useNavigation();

  return (
    <View style={{ flex: 1 }}> 
    <Header/>
      <Titulo title="Meu negócio" />
      <View style={{ padding: 10 }}>
        <Text>Olá, prestador! Seja bem-vindo à tela "Meu Negócio". </Text>
        <Text>Aqui você terá acesso a configurações gerais do seu negócio, voltados à exibição ao usuário.</Text>
      <BotaoOpcoes
        titulo="Estoque"
        opcoes={[
          { label: 'Gerenciar estoque', onPress: () => navigation.navigate('Estoque') },
          { label: 'Locais de Estoque', onPress: () => navigation.navigate('LocaisEstoque')  },
          { label: 'Histórico de Movimentações', onPress: () => console.log('Listar') },
        ]}
      />

      <LocalEstoque
          visible={modalVisible}
          onDismiss={() => setModalVisible(false)}
        />

      </View>
    </View>
  );
};

const styles = StyleSheet.create({

});

export default Negocio;