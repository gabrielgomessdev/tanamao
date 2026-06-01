import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  BriefcaseBusiness,
  ClipboardList,
  Heart,
  House,
  Menu,
  Search,
  Settings,
  Handshake,
  Users,
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

import HomeCliente from '../pages/clientes/Home';
import BuscarCliente from '../pages/clientes/BuscarCliente';
import Favoritos from '../pages/clientes/Favoritos';
import SolicitacoesFeitas from '../pages/clientes/Solicitacoes';
import TodosServicos from '../pages/clientes/TodosServicos';
import HomePrestador from '../pages/prestadores/Home';
import Gerenciar from '../pages/prestadores/Gerenciamento';
import SolicitacoesRecebidas from '../pages/prestadores/Solicitacoes';
import Negocio from '../pages/prestadores/Negocio';
import Estoque from '../pages/prestadores/Estoque';
import LocaisEstoque from '../pages/prestadores/LocaisEstoque';
import MovimentarEstoque from '../pages/prestadores/MovimentarEstoque';
import HistoricoMovimentacoes from '../pages/prestadores/HistoricoMovimentacoes';
import CadastroServicoProduto from '../pages/prestadores/CadastroServicoProduto';
import SelecionarTipoCadastro from '../pages/prestadores/SelecionarTipoCadastro';
import CadastroServico from '../pages/prestadores/CadastroServico';
import CadastroProduto from '../pages/prestadores/CadastroProduto';
import MeuPerfil from '../pages/MeuPerfil';
import Fornecedores from '../pages/prestadores/Fornecedores';
import Clientes from '../pages/prestadores/Clientes';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function EmptyTabScreen() {
  return <View style={styles.emptyScreen} />;
}

function HomePrestadorStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomePrestadorInicial" component={HomePrestador} />
      <Stack.Screen name="CadastroServicoProduto" component={CadastroServicoProduto} />
      <Stack.Screen name="SelecionarTipoCadastro" component={SelecionarTipoCadastro} />
      <Stack.Screen name="CadastroServico" component={CadastroServico} />
      <Stack.Screen name="CadastroProduto" component={CadastroProduto} />
    </Stack.Navigator>
  );
}

function BuscarClienteStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="BuscarClienteHome" component={BuscarCliente} />
      <Stack.Screen name="TodosServicos" component={TodosServicos} />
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
      <Stack.Screen
        name="HistoricoMovimentacoes"
        component={HistoricoMovimentacoes}
      />
      <Stack.Screen name="CadastroServicoProduto" component={CadastroServicoProduto} />
      <Stack.Screen name="SelecionarTipoCadastro" component={SelecionarTipoCadastro} />
      <Stack.Screen name="CadastroServico" component={CadastroServico} />
      <Stack.Screen name="CadastroProduto" component={CadastroProduto} />
      <Stack.Screen name="Gerenciamento" component={Gerenciar} />
      <Stack.Screen name="Fornecedores" component={Fornecedores} />
      <Stack.Screen name="Clientes" component={Clientes} />
    </Stack.Navigator>
  );
}

const tabConfig = {
  HomeCliente: { icon: House, label: 'Inicio' },
  BuscarCliente: { icon: Search, label: 'Buscar' },
  SolicitacoesFeitas: { icon: Handshake, label: 'Serviços' },
  Favoritos: { icon: Heart, label: 'Favoritos' },
  HomePrestador: { icon: House, label: 'Inicio' },
  Gerenciar: { icon: Settings, label: 'Gerenciar' },
  SolicitacoesRecebidas: { icon: ClipboardList, label: 'Pedidos' },
  Negocio: { icon: BriefcaseBusiness, label: 'Negocio' },
  Fornecedores: { icon: Users, label: 'Fornecedores' },
  Clientes: { icon: Users, label: 'Clientes' },
  MeuPerfil: { icon: Menu, label: 'Menu' },
};

function TabIcon({ routeName, focused }) {
  const config = tabConfig[routeName] || { icon: Menu, label: routeName };
  const IconComponent = config.icon;
  const color = focused ? '#0A78D1' : '#5F6875';

  return (
    <View style={styles.tabContent}>
      <IconComponent size={26} color={color} strokeWidth={2.1} />
      <Text
        style={[styles.tabLabel, focused && styles.tabLabelActive]}
        numberOfLines={1}
      >
        {config.label}
      </Text>
    </View>
  );
}

const MenuInferior = () => {
  const [tipoUser, setTipoUser] = useState(null);
  const insets = useSafeAreaInsets();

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

  if (!tipoUser) {
    return null;
  }

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          height: 78 + insets.bottom,
          paddingTop: 16,
          paddingBottom: Math.max(insets.bottom, 8),
          paddingHorizontal: 12,
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E6E9EF',
          elevation: 10,
          shadowColor: '#000',
          shadowOpacity: 0.05,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: -2 },
        },
        tabBarItemStyle: {
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: 0,
        },
        tabBarIcon: ({ focused }) => (
          <TabIcon routeName={route.name} focused={focused} />
        ),
      })}
    >
      {tipoUser === 'cliente' ? (
        <>
          <Tab.Screen name="HomeCliente" component={HomeCliente} />
          <Tab.Screen
            name="BuscarCliente"
            component={BuscarClienteStack}
            options={{ unmountOnBlur: false }}
            listeners={({ navigation }) => ({
              tabPress: () => {
                navigation.navigate('BuscarCliente', {
                  screen: 'BuscarClienteHome',
                });
              },
            })}
          />
          <Tab.Screen
            name="SolicitacoesFeitas"
            component={SolicitacoesFeitas}
          />
          <Tab.Screen name="Favoritos" component={Favoritos} />
          <Tab.Screen name="MeuPerfil" component={MeuPerfil} />
        </>
      ) : (
        <>
          <Tab.Screen
  name="HomePrestador"
  component={HomePrestadorStack}
  options={{ unmountOnBlur: false }}
  listeners={({ navigation }) => ({
    tabPress: () => {
      navigation.navigate('HomePrestador', {
        screen: 'HomePrestadorInicial',
      });
    },
  })}
/>
          <Tab.Screen name="Gerenciar" component={Gerenciar} />
          <Tab.Screen
            name="SolicitacoesRecebidas"
            component={SolicitacoesRecebidas}
          />
          <Tab.Screen name="Negocio" component={NegocioStack} />
          <Tab.Screen name="MeuPerfil" component={MeuPerfil} />
        </>
      )}
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  emptyScreen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    width: 68,
  },
  tabLabel: {
    width: '100%',
    fontSize: 11,
    lineHeight: 13,
    color: '#5F6875',
    fontFamily: 'Poppins_600SemiBold',
    textAlign: 'center',
  },
  tabLabelActive: {
    color: '#0A78D1',
  },
});

export default MenuInferior;
