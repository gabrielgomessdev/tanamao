import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from "react-native-safe-area-context";
import AsyncStorage from '@react-native-async-storage/async-storage';

import HomeCliente from '../pages/clientes/Home';
import Favoritos from '../pages/clientes/Favoritos';
import SolicitacoesFeitas from '../pages/clientes/Solicitacoes';
import CadastroCliente from '../pages/clientes/CadastroCliente';
import HomePrestador from '../pages/prestadores/Home';
import Gerenciar from '../pages/prestadores/Gerenciamento';
import SolicitacoesRecebidas from '../pages/prestadores/Solicitacoes';
import Negocio from '../pages/prestadores/Negocio';
import Estoque from '../pages/prestadores/Estoque';
import LocaisEstoque from '../pages/prestadores/LocaisEstoque';
import MovimentarEstoque from '../pages/prestadores/MovimentarEstoque';
import HistoricoMovimentacoes from '../pages/prestadores/HistoricoMovimentacoes';
import CadastroServicoProduto from '../pages/prestadores/CadastroServicoProduto';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomePrestadorStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="HomePrestadorInicial" component={HomePrestador} /> 
    <Stack.Screen name="CadastroServicoProduto" component={CadastroServicoProduto} />
    </Stack.Navigator>
  );
}

function NegocioStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="NegocioHome" component={Negocio} />
      <Stack.Screen name="Estoque" component={Estoque} />
      <Stack.Screen name="LocaisEstoque" component={LocaisEstoque} />
      <Stack.Screen name="MovimentarEstoque" component={MovimentarEstoque} />
      <Stack.Screen name="HistoricoMovimentacoes" component={HistoricoMovimentacoes} />
      <Stack.Screen name="CadastroServicoProduto" component={CadastroServicoProduto} />
      <Stack.Screen name="Gerenciamento" component={Gerenciar} />
    </Stack.Navigator>
  );
}

const tabConfig = {
  HomeCliente: { icon: 'home', label: 'Início' },
  SolicitacoesFeitas: { icon: 'cart', label: 'Solicitações' },
  Favoritos: { icon: 'heart', label: 'Favoritos' },
  HomePrestador: { icon: 'home', label: 'Início' },
  Gerenciar: { icon: 'chart-pie', label: 'Gerenciar' },
  SolicitacoesRecebidas: { icon: 'note-text', label: 'Solicitações' },
  Negocio: { icon: 'store', label: 'Negócio' },
  CadastroCliente: { icon: 'account-circle', label: 'CadastroCliente' },
};

const MenuInferior = () => {
  const [tipoUser, setTipoUser] = useState(null);

  useEffect(() => {
    const obterPerfil = async () => {
      const storage = await AsyncStorage.getItem('@usuario');
      if (storage) {
        const user = JSON.parse(storage);
        setTipoUser(user.tipo);
      }
    };
    obterPerfil();
  }, []);

  const insets = useSafeAreaInsets();

  if (!tipoUser) return null;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        const config = tabConfig[route.name] || {
          icon: 'circle',
          label: route.name,
        };

        return {
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#093A6B',
            height: 60 + insets.bottom,
            paddingBottom: insets.bottom,
          },
          tabBarItemStyle: {
            justifyContent: 'center',
            alignItems: 'center',
          },
          tabBarIconStyle: {
            marginTop: 9,
          },
          tabBarActiveTintColor: '#fff',
          tabBarInactiveTintColor: '#B0C4DE',
          tabBarShowLabel: false,
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: 'center' }}>
              <MaterialCommunityIcons
                name={config.icon}
                size={focused ? 32 : 26}
                color={focused ? '#fff' : '#B0C4DE'}
              />
              {focused && (
                <Text style={{ color: '#fff', fontSize: 11 }}>
                  {config.label}
                </Text>
              )}
            </View>
          ),
        };
      }}
    >
      {tipoUser === 'cliente' ? (
        <>
          <Tab.Screen name="HomeCliente" component={HomeCliente} />
          <Tab.Screen name="SolicitacoesFeitas" component={SolicitacoesFeitas} />
          <Tab.Screen name="Favoritos" component={Favoritos} />
        </>
      ) : (
        <>
          <Tab.Screen name="HomePrestador" component={HomePrestadorStack}
            listeners={({ navigation }) => ({
              tabPress: () => {
                navigation.navigate('HomePrestador', { screen: 'HomePrestadorInicial' });
              },
            })} />      
          <Tab.Screen name="Gerenciar" component={Gerenciar} />
          <Tab.Screen name="SolicitacoesRecebidas" component={SolicitacoesRecebidas} />
          <Tab.Screen name="Negocio" component={NegocioStack} />
        </>
      )}
    </Tab.Navigator>
  );
};

export default MenuInferior;