import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from  'react-native';
import { Card, IconButton, Divider, Searchbar } from 'react-native-paper';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import Titulo from '../../components/Titulo';
import Header from '../../components/Header';
import Container from '../../components/Container';
import Body from '../../components/Body';
import PesquisaEFiltroSOL from '../../components/FiltroePesquisaSolicitacoes';

const DATA = [
  {
    id: 1,
    tipo: 'orçamento',
    data_solicitacao: '28/07/2026',
    data_atendimento: '03/05/2026',
    status: 'em análise',
    observacao: 'Preferência de retirada no período da manhã.',
    id_cliente: 'Mariana Costa',
    id_prestador: 'Doce Encanto Confeitaria',
    itens: [
      {
        id_item: 1,
        nome_item: 'Bolo de aniversário 2kg',
        quantidade: 1,
        preco_un: 95.0,
        observacao_item: 'Tema floral em tons lilás'
      },
      {
        id_item: 2,
        nome_item: 'Docinho gourmet',
        quantidade: 50,
        preco_un: 2.5,
        observacao_item: 'Metade brigadeiro, metade beijinho'
      }
    ],
    valor_total: 220.0
  },
  {
    id: 2,
    tipo: 'pedido',
    data_solicitacao: '27/04/2026',
    data_atendimento: '30/04/2026',
    status: 'aceito',
    observacao: 'Entregar direto na recepção do prédio.',
    id_cliente: 'Carlos Henrique',
    id_prestador: 'Doce Encanto Confeitaria',
    itens: [
      {
        id_item: 3,
        nome_item: 'Bolo caseiro',
        quantidade: 3,
        preco_un: 28.0,
        observacao_item: 'Sabores variados'
      },
      {
        id_item: 4,
        nome_item: 'Suco natural 500ml',
        quantidade: 10,
        preco_un: 8.0,
        observacao_item: 'Sabores variados'
      }
    ],
    valor_total: 164.0
  },
  {
    id: 3,
    tipo: 'orçamento',
    data_solicitacao: '29/04/2026',
    data_atendimento: '05/05/2026',
    status: 'recusado',
    observacao: 'Preciso de opção sem açúcar.',
    id_cliente: 'Fernanda Alves',
    id_prestador: 'Doce Encanto Confeitaria',
    itens: [
      {
        id_item: 5,
        nome_item: 'Torta integral',
        quantidade: 2,
        preco_un: 45.0,
        observacao_item: 'Sem açúcar e sem lactose'
      }
    ],
    valor_total: 90.0
  },
  {
    id: 4,
    tipo: 'pedido',
    data_solicitacao: '30/04/2026',
    data_atendimento: '02/05/2026',
    status: 'aceito',
    observacao: 'Retirada por aplicativo de entrega.',
    id_cliente: 'Juliana Martins',
    id_prestador: 'Doce Encanto Confeitaria',
    itens: [
      {
        id_item: 6,
        nome_item: 'Caixa de cupcakes',
        quantidade: 2,
        preco_un: 48.0,
        observacao_item: 'Sabores chocolate e baunilha'
      }
    ],
    valor_total: 96.0
  },
  {
    id: 5,
    tipo: 'pedido',
    data_solicitacao: '26/04/2026',
    data_atendimento: '01/05/2026',
    status: 'em análise',
    observacao: 'Entrar em contato antes da entrega.',
    id_cliente: 'Ricardo Souza',
    id_prestador: 'Doce Encanto Confeitaria',
    itens: [
      {
        id_item: 7,
        nome_item: 'Pão de mel',
        quantidade: 12,
        preco_un: 6.5,
        observacao_item: 'Embalados individualmente'
      },
      {
        id_item: 8,
        nome_item: 'Biscoito amanteigado',
        quantidade: 6,
        preco_un: 12.5,
        observacao_item: 'Sabores sortidos'
      }
    ],
    valor_total: 153.0
  },
  {
    id: 6,
    tipo: 'orçamento',
    data_solicitacao: '30/04/2026',
    data_atendimento: '08/05/2026',
    status: 'em análise',
    observacao: 'Evento corporativo com 30 pessoas.',
    id_cliente: 'Patrícia Lima',
    id_prestador: 'Doce Encanto Confeitaria',
    itens: [
      {
        id_item: 9,
        nome_item: 'Coffee break doce',
        quantidade: 30,
        preco_un: 16.0,
        observacao_item: 'Incluir opções sem açúcar'
      }
    ],
    valor_total: 480.0
  },
  {
    id: 7,
    tipo: 'pedido',
    data_solicitacao: '25/04/2026',
    data_atendimento: '29/04/2026',
    status: 'recusado',
    observacao: 'Pagamento via PIX.',
    id_cliente: 'Lucas Ferreira',
    id_prestador: 'Doce Encanto Confeitaria',
    itens: [
      {
        id_item: 10,
        nome_item: 'Mini tortinhas',
        quantidade: 20,
        preco_un: 7.5,
        observacao_item: 'Sabores limão e morango'
      }
    ],
    valor_total: 150.0
  },
  {
    id: 8,
    tipo: 'orçamento',
    data_solicitacao: '29/04/2026',
    data_atendimento: '06/05/2026',
    status: 'aceito',
    observacao: 'Aniversário infantil com decoração temática.',
    id_cliente: 'Aline Rocha',
    id_prestador: 'Doce Encanto Confeitaria',
    itens: [
      {
        id_item: 11,
        nome_item: 'Bolo temático 3kg',
        quantidade: 1,
        preco_un: 180.0,
        observacao_item: 'Tema safari'
      },
      {
        id_item: 12,
        nome_item: 'Cupcake decorado',
        quantidade: 30,
        preco_un: 6.0,
        observacao_item: 'Tema safari'
      }
    ],
    valor_total: 360.0
  },
  {
    id: 9,
    tipo: 'pedido',
    data_solicitacao: '28/04/2026',
    data_atendimento: '01/05/2026',
    status: 'aceito',
    observacao: 'Entregar no portão lateral.',
    id_cliente: 'Bruno Nogueira',
    id_prestador: 'Doce Encanto Confeitaria',
    itens: [
      {
        id_item: 13,
        nome_item: 'Cesta de café da manhã',
        quantidade: 3,
        preco_un: 65.0,
        observacao_item: 'Itens variados e frescos'
      }
    ],
    valor_total: 195.0
  },
  {
    id: 10,
    tipo: 'orçamento',
    data_solicitacao: '30/04/2026',
    data_atendimento: '07/05/2026',
    status: 'em análise',
    observacao: 'Gostaria de embalagem para presente.',
    id_cliente: 'Camila Duarte',
    id_prestador: 'Doce Encanto Confeitaria',
    itens: [
      {
        id_item: 14,
        nome_item: 'Caixa personalizada de doces',
        quantidade: 10,
        preco_un: 18.5,
        observacao_item: 'Cores neutras e laço dourado'
      }
    ],
    valor_total: 185.0
  }
]


const SolicitacoesRecebidas = ({navigation}) => {

  const [dadosFiltrados, setDadosFiltrados] = useState(DATA);
  const handleFiltrar = (filtros) => {
    const { busca, tipo, status, dataAtendimento, dataSolicitacao } = filtros;
    let resultado = DATA.filter((item) => {
        
        const matchBusca = !busca || 
          item.id_cliente.toLowerCase().includes(busca.toLowerCase()) || 
          item.id.toString().includes(busca) ||
          item.itens.some(produto => 
            produto.nome_item.toLowerCase().includes(busca.toLowerCase())
          );
        
        const matchTipo = !tipo || item.tipo.toLowerCase() === tipo.toLowerCase();

        const matchStatus = !status || item.status.toLowerCase() === status.toLowerCase();

        const matchDataAtend = !dataAtendimento || 
          item.data_atendimento === dataAtendimento.toLocaleDateString('pt-BR');
        
        const matchDataSolicit = !dataSolicitacao || 
        item.data_solicitacao === dataSolicitacao.toLocaleDateString('pt-BR');

      return matchBusca && matchTipo && matchStatus && matchDataAtend && matchDataSolicit;
    });

    setDadosFiltrados(resultado);
  };

  const renderItem = ({ item }) => (
    <Card style={styles.card}>
      <TouchableOpacity>
        <View style={styles.row}>
          
          <IconButton
            icon={item.tipo === 'pedido' ? 'cart' : 'text-box-search'} color= "#093A6B"
          />

          <View style={styles.content}>
              <Text style={styles.titulo}>Solicitação #{item.id}</Text>
              <View style={styles.info}>
                <MaterialCommunityIcons name="tag" size={12} color="black" style={styles.icon} />
                <Text style={styles.rotulo}>Tipo: </Text>
                <Text style={{textTransform: 'capitalize'}}>{item.tipo}</Text>
              </View>
              <View style={styles.info}>
                <MaterialCommunityIcons name="clipboard-clock" size={12} color="black" style={styles.icon} />
                <Text style={styles.rotulo}>Status: </Text>
                <Text style={{textTransform: 'capitalize'}}>{item.status}</Text>
              </View>
              <View style={styles.info}>
                <MaterialCommunityIcons name="truck-delivery" size={14} color="black" style={styles.icon} />
                <Text style={styles.rotulo}>Entrega: </Text>
                <Text>{item.data_atendimento}</Text>
              </View>
              <View style={styles.info}>
                <MaterialCommunityIcons name="cash-multiple" size={14} color="black" style={styles.icon} />
                <Text style={styles.rotulo}>Valor: </Text>
                <Text>R${item.valor_total.toFixed(2)}</Text>
              </View>
              <View style={styles.info}>
                <MaterialCommunityIcons name="comment-processing" size={14} color="black" style={styles.icon} />            
                <Text style={styles.rotulo}>Observação: </Text>
              </View>
                <Text>{item.observacao}</Text>
            
          </View>

          <Text style={styles.data}>{item.dataentrega}</Text>
        
        </View>
      </TouchableOpacity>
    </Card>
      
  );

  return (
    <Container>
      <Header />
      <Titulo title="Solicitações de serviço" />
      <Body>
        <PesquisaEFiltroSOL onFiltrar={handleFiltrar} />
        <Text>
          {DATA.length}{' '}
          {DATA.length === 1
            ? 'solicitação total recebida'
            : 'solicitações totais recebidas'}
        </Text>
        <Divider style={styles.divisor} />
        <FlatList
          data={dadosFiltrados}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
        />
      </Body>
    </Container>
  ); 

};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#c0e8ea',
    margin: 10,
    padding: 5
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#093A6B',
    paddingBottom: 5,
  },
  data: {
    fontSize: 12,
  },
  info:{
    flexDirection: 'row',
  },
  icon:{
    marginTop: 3,
    marginRight: 2,
  },
  rotulo:{
    fontWeight: '600',
  }
});

export default SolicitacoesRecebidas;
