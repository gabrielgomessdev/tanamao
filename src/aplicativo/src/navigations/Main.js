import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MenuInferior from '../components/Menu';
import CadastroServicoProduto from '../pages/prestadores/CadastroServicoProduto';
import FinanceiroHome from '../pages/prestadores/financeiro/FinanceiroHome';
import NovaMovimentacao from "../pages/prestadores/financeiro/NovaMovimentacao";
import Gerenciamento from "../pages/prestadores/Gerenciamento";

const Stack = createNativeStackNavigator();

const Main = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>

      <Stack.Screen
        name="Tabs"
        component={MenuInferior}
      />

      <Stack.Screen
        name="CadastroServicoProduto"
        component={CadastroServicoProduto}
      />

      <Stack.Screen
        name="FinanceiroHome"
        component={FinanceiroHome}
      />

      <Stack.Screen
        name="NovaMovimentacao"
        component={NovaMovimentacao}
      />

      <Stack.Screen
        name="Gerenciamento"
        component={Gerenciamento}
      />

    </Stack.Navigator>
  );
};

export default Main;