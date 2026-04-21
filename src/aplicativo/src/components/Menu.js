import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { BottomNavigation } from 'react-native-paper';

import HomeCliente from '../pages/clientes/Home';
import HomePrestador from '../pages/prestadores/Home';
import Gerenciar from '../pages/prestadores/Gerenciamento';
import SolicitacoesRecebidas from '../pages/prestadores/Solicitacoes';
import Negocio from '../pages/prestadores/Negocio';
import Favoritos from '../pages/clientes/Favoritos';
import SolicitacoesFeitas from '../pages/clientes/Solicitacoes';
import CadastroCliente from '../pages/clientes/CadastroCliente';

const MenuInferior = () => {

  const [index, setIndex] = useState(0);
  const [routes] = useState([
    {key: 'homeC', title: 'Início', icon: 'home'},
    {key: 'solicitacoesFeitas', title: "Minhas Solicitações", icon: 'cart'},
    {key: 'favoritos', title: 'Favoritos', icon: 'heart'},
    {key: 'cadastro', title: 'Cadastro de Cliente', icon: 'account'},


    {key: 'homeP', title: 'Início', icon: 'home'},
    {key: 'gerenciar', title: 'Gerenciar', icon: 'chart-pie'},
    {key: 'solicitacoesRecebidas', title: 'Solicitações', icon: 'note-text'},
    {key: 'negocio', title: 'Meu negócio', icon: 'store'},
  ]);

  const renderScene = BottomNavigation.SceneMap({
    favoritos: Favoritos,
    homeC: HomeCliente,
    homeP: HomePrestador,
    gerenciar: Gerenciar,
    solicitacoesRecebidas: SolicitacoesRecebidas,
    solicitacoesFeitas: SolicitacoesFeitas,
    negocio: Negocio,
    cadastro: CadastroCliente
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