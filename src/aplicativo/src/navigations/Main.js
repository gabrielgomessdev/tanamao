import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MenuInferior from '../components/Menu';
import CadastroServicoProduto from '../pages/prestadores/CadastroServicoProduto';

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

    </Stack.Navigator>
  );
};

export default Main;