import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { BottomNavigation } from 'react-native-paper';

import Home from '../pages/Home';
import Gerenciar from '../pages/Gerenciamento';
import Solicitacoes from '../pages/Solicitacoes';
import Clientes from '../pages/Clientes';
import Negocio from '../pages/Negocio';

const MenuInferior = () => {

  const [index, setIndex] = useState(0);
  const [routes] = useState([
    {key: 'home', title: 'Início', icon: 'home'},
    {key: 'gerenciar', title: 'Gerenciar', icon: 'chart-pie'},
    {key: 'solicitacoes', title: 'Solicitações', icon: 'note-text'},
    {key: 'clientes', title: 'Clientes', icon: 'account-group'},
    {key: 'negocio', title: 'Meu negócio', icon: 'store'}
  ]);

  const renderScene = BottomNavigation.SceneMap({
    home: Home,
    gerenciar: Gerenciar,
    solicitacoes: Solicitacoes,
    clientes: Clientes,
    negocio: Negocio
  });

  return(
    <BottomNavigation 
      navigationState = {{index, routes}}
      onIndexChange={setIndex}
      renderScene={renderScene}
      barStyle={styles.nav}
    />
  );

};

const styles = StyleSheet.create({

  nav:{
    backgroundColor: "#093A6B",
    paddingBottom: 35
  }

});

export default MenuInferior;