import React, { useState } from 'react';
import { Text, StyleSheet, FlatList } from 'react-native';
import { List, Divider, Modal, Portal, Button } from 'react-native-paper';

import Body from '../components/Body';
import Titulo from '../components/Titulo';
import Container from '../components/Container';

const DATA = [
  {
    id: 1,
    cliente: 'Ana Lúcia',
    titulo: 'Orçamento #1',
    tiposervico: 'orçamento',
    classificacao: 'servico',
    datapedido: '30/04/2026',
    dataentrega: '05/05/2026',
    localizacao: 'Funcionários - Belo Horizonte/MG',
    qtditens: 1,
    itens: 'Bolo de aniversário personalizado',
    descricao:
      'Bolo de chocolate com recheio de ninho e decoração da Skye, de Patrulha Canina',
    status: 'em análise',
  },
  {
    id: 2,
    cliente: 'Marco',
    titulo: 'Pedido #2',
    tiposervico: 'ordem de serviço',
    classificacao: 'produto',
    datapedido: '20/03/2026',
    dataentrega: '25/03/2026',
    localizacao: 'Lourdes - Belo Horizonte/MG',
    qtditens: 1,
    itens: 'Kit de brigadeiros (50 Un.)',
    descricao: 'Cobertos com granulado colorido',
    status: 'em atendimento',
  },
  {
    id: 3,
    cliente: 'Iago',
    titulo: 'Pedido #3',
    tiposervico: 'ordem de serviço',
    classificacao: 'produto',
    datapedido: '20/03/2026',
    dataentrega: '25/03/2026',
    localizacao: 'Lourdes - Belo Horizonte/MG',
    qtditens: 1,
    itens: 'Kit de quiche de alho e bacon (03 Un.)',
    descricao: 'Cobertos com granulado colorido',
    status: 'em atendimento',
  },
  {
  id: 4,
  cliente: 'Fernanda',
  titulo: 'Orçamento #2',
  tiposervico: 'orçamento',
  classificacao: 'servico',
  datapedido: '01/04/2026',
  dataentrega: '10/04/2026',
  localizacao: 'Savassi - Belo Horizonte/MG',
  qtditens: 1,
  itens: 'Buffet para aniversário',
  descricao: 'Serviço completo para 30 pessoas',
  status: 'em análise',
},
{
  id: 5,
  cliente: 'Carlos Eduardo',
  titulo: 'Pedido #4',
  tiposervico: 'ordem de serviço',
  classificacao: 'produto',
  datapedido: '28/03/2026',
  dataentrega: '02/04/2026',
  localizacao: 'Centro - Contagem/MG',
  qtditens: 2,
  itens: 'Tortas salgadas (frango e palmito)',
  descricao: 'Tamanho médio',
  status: 'finalizado',
},
{
  id: 6,
  cliente: 'Juliana',
  titulo: 'Pedido #5',
  tiposervico: 'ordem de serviço',
  classificacao: 'produto',
  datapedido: '15/03/2026',
  dataentrega: '20/03/2026',
  localizacao: 'Buritis - Belo Horizonte/MG',
  qtditens: 1,
  itens: 'Bolo de cenoura com cobertura de chocolate',
  descricao: 'Sem lactose',
  status: 'finalizado',
},
{
  id: 7,
  cliente: 'Rafael',
  titulo: 'Orçamento #3',
  tiposervico: 'orçamento',
  classificacao: 'servico',
  datapedido: '02/04/2026',
  dataentrega: '08/04/2026',
  localizacao: 'Eldorado - Contagem/MG',
  qtditens: 1,
  itens: 'Coffee break corporativo',
  descricao: 'Para reunião com 15 pessoas',
  status: 'em atendimento',
},
{
  id: 8,
  cliente: 'Patrícia',
  titulo: 'Pedido #6',
  tiposervico: 'ordem de serviço',
  classificacao: 'produto',
  datapedido: '25/03/2026',
  dataentrega: '30/03/2026',
  localizacao: 'Alípio de Melo - Belo Horizonte/MG',
  qtditens: 3,
  itens: 'Caixa de cupcakes variados',
  descricao: 'Sabores chocolate, baunilha e red velvet',
  status: 'em atendimento',
},
{
  id: 9,
  cliente: 'Lucas',
  titulo: 'Orçamento #4',
  tiposervico: 'orçamento',
  classificacao: 'servico',
  datapedido: '03/04/2026',
  dataentrega: '12/04/2026',
  localizacao: 'Cidade Nova - Belo Horizonte/MG',
  qtditens: 1,
  itens: 'Decoração de festa infantil',
  descricao: 'Tema super-heróis',
  status: 'em análise',
},
{
  id: 10,
  cliente: 'Amanda',
  titulo: 'Pedido #7',
  tiposervico: 'ordem de serviço',
  classificacao: 'produto',
  datapedido: '18/03/2026',
  dataentrega: '22/03/2026',
  localizacao: 'Barreiro - Belo Horizonte/MG',
  qtditens: 1,
  itens: 'Bolo de casamento simples',
  descricao: 'Cobertura branca com flores naturais',
  status: 'finalizado',
},
{
  id: 11,
  cliente: 'Diego',
  titulo: 'Pedido #8',
  tiposervico: 'ordem de serviço',
  classificacao: 'produto',
  datapedido: '29/03/2026',
  dataentrega: '04/04/2026',
  localizacao: 'Centro - Betim/MG',
  qtditens: 5,
  itens: 'Pães de queijo gourmet',
  descricao: 'Recheados com queijo e bacon',
  status: 'em atendimento',
},
{
  id: 12,
  cliente: 'Camila',
  titulo: 'Orçamento #5',
  tiposervico: 'orçamento',
  classificacao: 'servico',
  datapedido: '04/04/2026',
  dataentrega: '15/04/2026',
  localizacao: 'Nova Lima/MG',
  qtditens: 1,
  itens: 'Buffet para casamento',
  descricao: 'Evento para 80 convidados',
  status: 'em análise',
},
{
  id: 13,
  cliente: 'Bruno',
  titulo: 'Pedido #9',
  tiposervico: 'ordem de serviço',
  classificacao: 'produto',
  datapedido: '22/03/2026',
  dataentrega: '27/03/2026',
  localizacao: 'Santa Tereza - Belo Horizonte/MG',
  qtditens: 2,
  itens: 'Kit festa simples',
  descricao: 'Inclui bolo, salgados e refrigerante',
  status: 'finalizado',
}
];

const Solicitacoes = () => {
  const [visible, setVisible] = useState(false);

  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);
  const containerStyle = { backgroundColor: 'white', padding: 20, margin: 10 };
  const [itemSelecionado, setItemSelecionado] = useState(null);

  const abrirModal = (item) => {
    setItemSelecionado(item);
    setVisible(true);
  };

  const renderItem = ({ item }) => (
    <List.Item
      title={item.titulo}
      description={item.status}
      onPress={() => abrirModal(item)}
      left={(props) => (
        <List.Icon
          {...props}
          color="black"
          icon={item.classificacao == 'produto' ? 'cart' : 'text-box-search'}
        />
      )}
      right={(props) => (
        <Text {...props} style={{ alignSelf: 'center' }}>
          {item.dataentrega}
        </Text>
      )}
    />
  );

  return (
    <Container>
      <Titulo title="Solicitações de serviço" />
      <Body>
        <Text>
          {DATA.length}{' '}
          {DATA.length === 1
            ? 'solicitação recebida'
            : 'solicitações recebidas'}
        </Text>
        <Divider style={styles.divisor} />
        <Portal>
          <Modal
            visible={visible}
            onDismiss={hideModal}
            contentContainerStyle={containerStyle}>
            {itemSelecionado && (
              <>
                <Text>{itemSelecionado.titulo}</Text>
                <Text>Cliente: {itemSelecionado.cliente}</Text>
                <Text>Tipo: {itemSelecionado.tiposervico}</Text>
                <Text>Status: {itemSelecionado.status}</Text>
                <Text>Qtd: {itemSelecionado.qtditens}</Text>
                <Text>Item: {itemSelecionado.itens}</Text>
                <Text>Observação: {itemSelecionado.descricao}</Text>
                <Text>Entrega: {itemSelecionado.dataentrega}</Text>

                <Button onPress={hideModal}>Fechar</Button>
              </>
            )}
          </Modal>
        </Portal>
        <FlatList
          data={DATA}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
        />
      </Body>
    </Container>
  );
};

const styles = StyleSheet.create({
  divisor: {
    marginTop: 5,
  },
});

export default Solicitacoes;
