import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from  'react-native';
import { Card, IconButton, Divider } from 'react-native-paper';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import Titulo from '../../components/Titulo';
import Header from '../../components/Header';
import Container from '../../components/Container';
import Body from '../../components/Body';
import PesquisaEFiltroSOL from '../../components/FiltroePesquisaSolicitacoes';

import { ExibirSolicitacoesFeitas } from '../../services/solicitacoesFeitas';

const DATA = [
  {
    id: 1,
    tipo: 'pedido',
    status: 'finalizado',
    id_prestador: 'Elétrica Rápida BH',
    avaliacao: 4.8,
    comentario: 'Resolveu a queda de energia rapidamente.',
    data_solicitacao: '01/05/2026',
    data_atendimento: '03/05/2026',
    horario_saida: '09:00',
    id_cliente: 'Mariana Costa',
    contato: '(31) 98888-1111',
    modalidade: 'visita',
    endereco_completo: 'Rua Sergipe, 550, Funcionários - Belo Horizonte/MG',
    taxa_entrega_visita: 20.0,
    status_pagamento: 'pago',
    forma_pagamento: 'PIX',
    observacao: 'Tomadas da cozinha sem funcionar.',
    itens: [
      { id_item: 1, nome_item: 'Troca de tomada', quantidade: 4, preco_un: 35.0, observacao_item: '' },
      { id_item: 2, nome_item: 'Revisão elétrica', quantidade: 1, preco_un: 120.0, observacao_item: '' }
    ],
    valor_total: 280.0
  },

  {
    id: 2,
    tipo: 'orçamento',
    status: 'em análise',
    id_prestador: 'Jardins Primavera',
    data_solicitacao: '02/05/2026',
    data_atendimento: '06/05/2026',
    horario_saida: '14:00',
    id_cliente: 'Mariana Costa',
    contato: '(31) 98888-1111',
    modalidade: 'visita',
    endereco_completo: 'Rua Sergipe, 550, Funcionários - Belo Horizonte/MG',
    taxa_entrega_visita: 15.0,
    status_pagamento: 'pendente',
    forma_pagamento: 'Dinheiro',
    observacao: 'Preciso podar cerca viva e plantar flores.',
    itens: [
      { id_item: 3, nome_item: 'Poda de jardim', quantidade: 1, preco_un: 180.0, observacao_item: '' },
      { id_item: 4, nome_item: 'Plantio de mudas', quantidade: 12, preco_un: 15.0, observacao_item: 'Flores coloridas' }
    ],
    valor_total: 375.0
  },

  {
    id: 3,
    tipo: 'pedido',
    status: 'aceito',
    id_prestador: 'HidroMax Serviços',
    data_solicitacao: '28/04/2026',
    data_atendimento: '30/04/2026',
    horario_saida: '08:30',
    id_cliente: 'Mariana Costa',
    contato: '(31) 98888-1111',
    modalidade: 'visita',
    endereco_completo: 'Rua Sergipe, 550, Funcionários - Belo Horizonte/MG',
    taxa_entrega_visita: 25.0,
    status_pagamento: 'pago',
    forma_pagamento: 'Débito',
    observacao: 'Vazamento embaixo da pia.',
    itens: [
      { id_item: 5, nome_item: 'Troca de sifão', quantidade: 1, preco_un: 90.0, observacao_item: '' },
      { id_item: 6, nome_item: 'Mão de obra hidráulica', quantidade: 1, preco_un: 140.0, observacao_item: '' }
    ],
    valor_total: 255.0
  },

  {
    id: 4,
    tipo: 'pedido',
    status: 'finalizado',
    id_prestador: 'Pinturas Ideal',
    avaliacao: 5.0,
    comentario: 'Excelente acabamento e muito organizado.',
    data_solicitacao: '25/04/2026',
    data_atendimento: '02/05/2026',
    horario_saida: '10:00',
    id_cliente: 'Mariana Costa',
    contato: '(31) 98888-1111',
    modalidade: 'visita',
    endereco_completo: 'Rua Sergipe, 550, Funcionários - Belo Horizonte/MG',
    taxa_entrega_visita: 0.0,
    status_pagamento: 'pago',
    forma_pagamento: 'Crédito',
    observacao: 'Pintura da sala e corredor.',
    itens: [
      { id_item: 7, nome_item: 'Pintura interna', quantidade: 2, preco_un: 450.0, observacao_item: 'Tinta branca fosca' }
    ],
    valor_total: 900.0
  },

  {
    id: 5,
    tipo: 'orçamento',
    status: 'recusado',
    id_prestador: 'CleanHouse Faxinas',
    justificativa_recusa_cancelamento: 'Agenda indisponível para a data solicitada.',
    data_solicitacao: '03/05/2026',
    data_atendimento: '04/05/2026',
    horario_saida: '07:00',
    id_cliente: 'Mariana Costa',
    contato: '(31) 98888-1111',
    modalidade: 'visita',
    endereco_completo: 'Rua Sergipe, 550, Funcionários - Belo Horizonte/MG',
    taxa_entrega_visita: 10.0,
    status_pagamento: 'pendente',
    forma_pagamento: 'PIX',
    observacao: 'Faxina pós-festa.',
    itens: [
      { id_item: 8, nome_item: 'Faxina pesada', quantidade: 1, preco_un: 300.0, observacao_item: '' }
    ],
    valor_total: 310.0
  },

  {
    id: 6,
    tipo: 'pedido',
    status: 'finalizado',
    id_prestador: 'TechFix Informática',
    avaliacao: 4.6,
    comentario: 'Notebook voltou bem mais rápido.',
    data_solicitacao: '20/04/2026',
    data_atendimento: '22/04/2026',
    horario_saida: '16:00',
    id_cliente: 'Mariana Costa',
    contato: '(31) 98888-1111',
    modalidade: 'entrega',
    endereco_completo: 'Rua Sergipe, 550, Funcionários - Belo Horizonte/MG',
    taxa_entrega_visita: 18.0,
    status_pagamento: 'pago',
    forma_pagamento: 'PIX',
    observacao: 'Notebook muito lento.',
    itens: [
      { id_item: 9, nome_item: 'Formatação de notebook', quantidade: 1, preco_un: 180.0, observacao_item: '' },
      { id_item: 10, nome_item: 'Instalação de SSD', quantidade: 1, preco_un: 250.0, observacao_item: '' }
    ],
    valor_total: 448.0
  },

  {
    id: 7,
    tipo: 'orçamento',
    status: 'aceito',
    id_prestador: 'Vidraçaria Horizonte',
    data_solicitacao: '29/04/2026',
    data_atendimento: '08/05/2026',
    horario_saida: '13:00',
    id_cliente: 'Mariana Costa',
    contato: '(31) 98888-1111',
    modalidade: 'visita',
    endereco_completo: 'Rua Sergipe, 550, Funcionários - Belo Horizonte/MG',
    taxa_entrega_visita: 30.0,
    status_pagamento: 'pendente',
    forma_pagamento: 'Boleto',
    observacao: 'Troca de vidro da varanda.',
    itens: [
      { id_item: 11, nome_item: 'Vidro temperado', quantidade: 2, preco_un: 320.0, observacao_item: '' },
      { id_item: 12, nome_item: 'Instalação', quantidade: 1, preco_un: 180.0, observacao_item: '' }
    ],
    valor_total: 850.0
  },

  {
    id: 8,
    tipo: 'pedido',
    status: 'recusado',
    id_prestador: 'Ar Gelado Climatização',
    justificativa_recusa_cancelamento: 'Atendimento somente em região central.',
    data_solicitacao: '04/05/2026',
    data_atendimento: '05/05/2026',
    horario_saida: '15:30',
    id_cliente: 'Mariana Costa',
    contato: '(31) 98888-1111',
    modalidade: 'visita',
    endereco_completo: 'Rua Sergipe, 550, Funcionários - Belo Horizonte/MG',
    taxa_entrega_visita: 20.0,
    status_pagamento: 'pendente',
    forma_pagamento: 'PIX',
    observacao: 'Ar-condicionado não está gelando.',
    itens: [
      { id_item: 13, nome_item: 'Manutenção preventiva', quantidade: 1, preco_un: 220.0, observacao_item: '' }
    ],
    valor_total: 240.0
  },

  {
    id: 9,
    tipo: 'pedido',
    status: 'finalizado',
    id_prestador: 'Monta Fácil',
    avaliacao: 4.9,
    comentario: 'Montagem rápida e sem sujeira.',
    data_solicitacao: '15/04/2026',
    data_atendimento: '17/04/2026',
    horario_saida: '11:00',
    id_cliente: 'Mariana Costa',
    contato: '(31) 98888-1111',
    modalidade: 'visita',
    endereco_completo: 'Rua Sergipe, 550, Funcionários - Belo Horizonte/MG',
    taxa_entrega_visita: 12.0,
    status_pagamento: 'pago',
    forma_pagamento: 'Dinheiro',
    observacao: 'Montar guarda-roupa novo.',
    itens: [
      { id_item: 14, nome_item: 'Montagem de guarda-roupa', quantidade: 1, preco_un: 350.0, observacao_item: '6 portas' }
    ],
    valor_total: 362.0
  },

  {
    id: 10,
    tipo: 'orçamento',
    status: 'finalizado',
    id_prestador: 'Segurança Total',
    avaliacao: 5.0,
    comentario: 'Sistema funcionando perfeitamente.',
    data_solicitacao: '10/04/2026',
    data_atendimento: '18/04/2026',
    horario_saida: '09:30',
    id_cliente: 'Mariana Costa',
    contato: '(31) 98888-1111',
    modalidade: 'visita',
    endereco_completo: 'Rua Sergipe, 550, Funcionários - Belo Horizonte/MG',
    taxa_entrega_visita: 35.0,
    status_pagamento: 'pago',
    forma_pagamento: 'Crédito',
    observacao: 'Instalar câmeras na garagem.',
    itens: [
      { id_item: 15, nome_item: 'Kit 4 câmeras', quantidade: 1, preco_un: 1200.0, observacao_item: '' },
      { id_item: 16, nome_item: 'Instalação completa', quantidade: 1, preco_un: 450.0, observacao_item: '' }
    ],
    valor_total: 1685.0
  }
];


const SolicitacoesFeitas = ({navigation}) => {

  const [dadosFiltrados, setDadosFiltrados] = useState(DATA);
  const handleFiltrar = (filtros) => {
    const { busca, tipo, status, dataAtendimento, dataSolicitacao } = filtros;
    let resultado = DATA.filter((item) => {
        
        const matchBusca = !busca || 
          item.id_cliente.toLowerCase().includes(busca.toLowerCase()) || 
          item.id_prestador.toLowerCase().includes(busca.toLowerCase()) ||
          item.id.toString().includes(busca) ||
          item.itens.some(produto => 
            produto.nome_item.toLowerCase().includes(busca.toLowerCase())
          ) ||
          item.observacao.toLowerCase().includes(busca.toLowerCase()) ||
          item.itens.some(produto =>
            produto.observacao_item.toLocaleLowerCase().includes(busca.toLowerCase())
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

 const coresSeloTipo = {
    pedido: '#5cd0f8',
    orçamento: '#f7b45a',
  };

  const coresSeloStatus = {
    'em análise': '#f9f764',
    'aceito': '#65bd6a',
    'recusado': '#fa7f6a',
    'finalizado': '#6cb2f9',
  };

  const iconSeloStatus = {
    'em análise': 'clipboard-text-search',
    'aceito': 'receipt-text-check',
    'recusado': 'close-circle-outline',
    'finalizado': 'package-check',
  };

  const coresIconSeloStatus = {
    'em análise': '#9d9b14',
    'aceito': '#048201',
    'recusado': '#b02e17',
    'finalizado': '#093a6b',
  };

  const renderItem = ({ item }) => (
    <Card style={styles.card}>
      <TouchableOpacity onPress={() => navigation.navigate('DetalhesSolFeitas', { item: item })}>

        <View style={{flexDirection: 'row', alignItems: 'center', marginVertical: 5}}>
          <View style={[styles.seloCard, {textTransform: 'capitalize', backgroundColor: coresSeloTipo[item.tipo]}]}>
            <MaterialCommunityIcons name={item.tipo === 'pedido' ? 'cart' : 'file-find'} size={11} color={item.tipo === 'pedido' ? '#1a84a7' : '#ab6c19'} style={{marginRight: 4}} />
            <Text style={styles.textoSelo}>{item.tipo}</Text>
          </View>

          <View style={[styles.seloCard, {textTransform: 'capitalize', backgroundColor: coresSeloStatus[item.status]}]}>
            <MaterialCommunityIcons name={iconSeloStatus[item.status]} size={11} color={coresIconSeloStatus[item.status]} style={{marginRight: 4}} />
            <Text style={styles.textoSelo}>{item.status}</Text>
          </View>

          {item.status === 'finalizado' && item.avaliacao && (
            <View style={[styles.seloCard, {backgroundColor: '#f9e476'}]}>
              <MaterialCommunityIcons name='star' size={11} color='#c0a200' style={{marginRight: 4}} />
              <Text style={styles.textoSelo}>{item.avaliacao}</Text>
            </View>
          )}

        </View>

        <View style={styles.cardRowContainer}>
          <View style={styles.colunaConteudo}>
            <View style={styles.row}>
              <View style={styles.content}>
                  <Text style={styles.titulo}>Solicitação #{item.id}</Text>
                  <View style={styles.info}>
                    <MaterialCommunityIcons name="account-hard-hat" size={14} color="black" style={styles.icon} />
                    <Text style={styles.rotulo}>Prestador: </Text>
                    <Text>{item.id_prestador}</Text>
                  </View>
                  <View style={styles.info}>
                    <MaterialCommunityIcons name="dolly" size={14} color="black" style={styles.icon} />
                    <Text style={styles.rotulo}>Modalidade: </Text>
                    <Text style={{textTransform: 'capitalize'}}>{item.modalidade}</Text>
                  </View>
                  <View style={styles.info}>
                    <MaterialCommunityIcons name="package" size={14} color="black" style={styles.icon} />
                    <Text style={styles.rotulo}>Atendimento: </Text>
                    <Text>{item.data_atendimento} às {item.horario_saida}h</Text>
                  </View>
                  <View style={styles.info}>
                    <MaterialCommunityIcons name="cash-multiple" size={14} color="black" style={styles.icon} />
                    <Text style={styles.rotulo}>Valor: </Text>
                    <Text>R${item.valor_total.toFixed(2)}</Text>
                  </View>
                  {item.observacao !== '' &&(
                  <View>
                    <View style={styles.info}>
                      <MaterialCommunityIcons name="comment-processing" size={14} color="black" style={styles.icon} />            
                      <Text style={styles.rotulo}>Observação: </Text>
                    </View>
                    <Text>{item.observacao}</Text>
                  </View>
                  )}
                
              </View>

              <Text style={styles.data}>{item.dataentrega}</Text>
            
            </View>
          </View>

          <View style={styles.colunaSeta}>
            <MaterialCommunityIcons name="chevron-right" size={25} color="#888" /> 
          </View>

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
          {dadosFiltrados.length}{' '}
          {dadosFiltrados.length === 1
            ? 'solicitação exibida'
            : 'solicitações exibidas'}
        </Text>
        <Divider />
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
    backgroundColor: '#eaedee',
    margin: 10,
    padding: 5,
    borderRadius: 15
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingLeft: 10
  },
  titulo: {
    fontSize: 18,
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
  },
  seloCard: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
    marginHorizontal: 5
  },
  textoSelo: {
    fontSize: 10,
    textTransform: 'capitalize'
  },
  cardRowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  colunaConteudo: {
    flex: 1, 
    paddingRight: 4,
  },
  colunaSeta: {
    justifyContent: 'center',
    alignItems: 'center',
  }
});

export default SolicitacoesFeitas;