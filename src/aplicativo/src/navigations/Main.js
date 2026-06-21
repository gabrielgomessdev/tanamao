import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MenuInferior from '../components/Menu';
import Login from '../pages/Login';
import RecuperarSenha from '../pages/RecuperarSenha';
import CadastroCliente from '../pages/clientes/CadastroCliente';
import CadastroServicoProduto from '../pages/prestadores/CadastroServicoProduto';
import SelecionarTipoCadastro from '../pages/prestadores/SelecionarTipoCadastro';
import CadastroServico from '../pages/prestadores/CadastroServico';
import CadastroProduto from '../pages/prestadores/CadastroProduto';
import EditarServico from '../pages/prestadores/EditarServico';
import EditarProduto from '../pages/prestadores/EditarProduto';
import SelecionarServico from '../pages/prestadores/SelecionarServico';
import SelecionarProduto from '../pages/prestadores/SelecionarProduto';
import FinanceiroHome from '../pages/prestadores/financeiro/FinanceiroHome';
import NovaMovimentacao from '../pages/prestadores/financeiro/NovaMovimentacao';
import Gerenciamento from '../pages/prestadores/Gerenciamento';
import SolicitacoesPrestador from '../pages/prestadores/Solicitacoes';
import DetalhesSolicitacoesPrestador from '../pages/prestadores/DetalhesSolRec';
import SolicitacoesClientes from '../pages/clientes/Solicitacoes';
import DetalhesSolicitacoesClientes from '../pages/clientes/DetalhesSolFeitas';
import MeuPerfil from '../pages/MeuPerfil';
import Registro from '../pages/registro';
import CadastroPrestador from '../pages/prestadores/CadastroPrestador';
import ConfirmacaoCadastroPrestador from '../pages/prestadores/ConfirmacaoCadastroPrestador';
import ConfirmacaoCadastroCliente from '../pages/clientes/ConfirmacaoCadastroCliente';
import DashboardFinanceiro from '../pages/prestadores/financeiro/DashboardFinanceiro';
import HomePrestador from '../pages/prestadores/Home';
import SolicitacaoServico from '../pages/clientes/SolicitacaoServico';
import SolicitacaoProduto from '../pages/clientes/SolicitacaoProduto';
import VitrinePrestador from '../pages/clientes/VitrinePrestador';
import TodosServicos from '../pages/clientes/TodosServicos';
import TodosProdutos from '../pages/clientes/TodosProdutos';

const Stack = createNativeStackNavigator();

const Main = () => {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="RecuperarSenha" component={RecuperarSenha} />

      <Stack.Screen name="CadastroCliente" component={CadastroCliente} />
      <Stack.Screen name="CadastroPrestador" component={CadastroPrestador} />
      <Stack.Screen
        name="ConfirmacaoCadastroPrestador"
        component={ConfirmacaoCadastroPrestador}
      />
      <Stack.Screen
        name="ConfirmacaoCadastroCliente"
        component={ConfirmacaoCadastroCliente}
      />
      <Stack.Screen name="Registro" component={Registro} />
        <Stack.Screen name="ConfirmacaoRecuperacaoSenha" component={require('../pages/ConfirmacaoRecuperacaoSenha').default} />
        <Stack.Screen name="RedefinirSenha" component={require('../pages/RedefinirSenha').default} />

      <Stack.Screen name="MeuPerfil" component={MeuPerfil} />

      <Stack.Screen name="HomePrestador" component={HomePrestador} />

      <Stack.Screen name="Tabs" component={MenuInferior} />

      <Stack.Screen
        name="CadastroServicoProduto"
        component={CadastroServicoProduto}
      />
      <Stack.Screen
        name="SelecionarTipoCadastro"
        component={SelecionarTipoCadastro}
      />
      <Stack.Screen
        name="CadastroServico"
        component={CadastroServico}
      />
      <Stack.Screen
        name="CadastroProduto"
        component={CadastroProduto}
      />
      <Stack.Screen
        name="EditarServico"
        component={EditarServico}
      />
      <Stack.Screen
        name="EditarProduto"
        component={EditarProduto}
      />
      <Stack.Screen
        name="SelecionarServico"
        component={SelecionarServico}
      />
      <Stack.Screen
        name="SelecionarProduto"
        component={SelecionarProduto}
      />

      <Stack.Screen name="FinanceiroHome" component={FinanceiroHome} />

      <Stack.Screen name="NovaMovimentacao" component={NovaMovimentacao} />

      <Stack.Screen name="Gerenciamento" component={Gerenciamento} />

      <Stack.Screen name="Solicitacoes" component={SolicitacoesPrestador} />

      <Stack.Screen
        name="DetalhesSolRec"
        component={DetalhesSolicitacoesPrestador}
      />

      <Stack.Screen
        name="SolicitacoesFeitas"
        component={SolicitacoesClientes}
      />

      <Stack.Screen
        name="DetalhesSolFeitas"
        component={DetalhesSolicitacoesClientes}
      />

      <Stack.Screen
        name="DashboardFinanceiro"
        component={DashboardFinanceiro}
      />

      <Stack.Screen
        name="SolicitacaoServico"
        component={SolicitacaoServico}
      />
      <Stack.Screen
        name="SolicitacaoProduto"
        component={SolicitacaoProduto}
      />
      <Stack.Screen
        name="VitrinePrestador"
        component={VitrinePrestador}
      />
      <Stack.Screen
        name="TodosServicos"
        component={TodosServicos}
      />
      <Stack.Screen
        name="TodosProdutos"
        component={TodosProdutos}
      />
    </Stack.Navigator>
  );
};

export default Main;