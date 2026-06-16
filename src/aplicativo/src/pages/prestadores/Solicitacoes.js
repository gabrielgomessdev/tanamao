import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from  'react-native';
import { Card, Divider } from 'react-native-paper';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import HomeHeader from '../../components/home/HomeHeader';
import Container from '../../components/Container';
import Body from '../../components/Body';
import PesquisaEFiltroSOL from '../../components/FiltroePesquisaSolicitacoes';

import { ExibirSolicitacoesRecebidas } from '../../services/solicitacoesRecebidas';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { formatarDataHoraDispositivo } from '../../utils/dateTime';

const DATA = [
  {
    id: 1,
    tipo: 'orçamento',
    status: 'em análise',
    id_prestador: 'Doce Beagá',
    data_solicitacao: '28/07/2026',
    data_atendimento: '03/05/2026',
    horario_saida: '10:30',
    id_cliente: 'Mariana Costa',
    contato: '(11) 98888-1111',
    modalidade: 'retirada',
    endereco_completo: '',
    taxa_entrega_visita: 0.0,
    status_pagamento: 'pendente',
    forma_pagamento: 'Crédito',
    observacao: '',
    itens: [
      { id_item: 1, nome_item: 'Bolo de aniversário 2kg', quantidade: 1, preco_un: 95.0, observacao_item: 'Tema floral em tons lilás' },
      { id_item: 2, nome_item: 'Docinho gourmet', quantidade: 50, preco_un: 2.5, observacao_item: 'Metade brigadeiro, metade beijinho' }
    ],
    valor_total: 220.0
  },
  {
    id: 2,
    tipo: 'pedido',
    status: 'aceito',
    id_prestador: 'Doce Beagá',
    data_solicitacao: '27/04/2026',
    data_atendimento: '30/04/2026',
    horario_saida: '15:00',
    id_cliente: 'Carlos Henrique',
    contato: '(11) 97777-2222',
    modalidade: 'entrega',
    endereco_completo: 'Rua Pernambuco, 1250, Apto 402, Savassi - Belo Horizonte/MG',
    taxa_entrega_visita: 15.0,
    status_pagamento: 'pago',
    forma_pagamento: 'Dinheiro',
    observacao: 'Entregar direto na recepção.',
    itens: [
      { id_item: 3, nome_item: 'Bolo caseiro', quantidade: 3, preco_un: 28.0, observacao_item: 'Sabores variados' },
      { id_item: 4, nome_item: 'Suco natural 500ml', quantidade: 10, preco_un: 8.0, observacao_item: '' }
    ],
    valor_total: 179.0
  },
  {
    id: 3,
    tipo: 'orçamento',
    status: 'recusado',
    id_prestador: 'Doce Beagá',
    justificativa_recusa_cancelamento: 'Não trabalhamos com linha diet aos finais de semana.',
    data_solicitacao: '29/04/2026',
    data_atendimento: '05/05/2026',
    horario_saida: '09:00',
    id_cliente: 'Fernanda Alves',
    contato: '(11) 96666-3333',
    modalidade: 'entrega',
    endereco_completo: 'Rua Santa Catarina, 1020, Lourdes - Belo Horizonte/MG',
    taxa_entrega_visita: 10.0,
    status_pagamento: 'pendente',
    forma_pagamento: 'PIX',
    observacao: 'Preciso de opção sem açúcar.',
    itens: [
      { id_item: 5, nome_item: 'Torta integral', quantidade: 2, preco_un: 45.0, observacao_item: 'Sem açúcar' }
    ],
    valor_total: 100.0
  },
  {
    id: 4,
    tipo: 'pedido',
    status: 'finalizado',
    id_prestador: 'Doce Beagá',
    avaliacao: 5.0,
    comentario: 'Entrega rápida e cupcakes deliciosos.',
    data_solicitacao: '30/04/2026',
    data_atendimento: '02/05/2026',
    horario_saida: '14:00',
    id_cliente: 'Juliana Martins',
    contato: '(11) 95555-4444',
    modalidade: 'retirada',
    endereco_completo: '',
    taxa_entrega_visita: 0.0,
    status_pagamento: 'pago',
    forma_pagamento: 'Débito',
    observacao: 'Retirada por aplicativo.',
    itens: [
      { id_item: 6, nome_item: 'Caixa de cupcakes', quantidade: 2, preco_un: 48.0, observacao_item: '' }
    ],
    valor_total: 96.0
  },
  {
    id: 5,
    tipo: 'pedido',
    status: 'finalizado',
    id_prestador: 'Doce Beagá',
    avaliacao: 4.5,
    comentario: 'O pão de mel estava incrível, mas a embalagem amassou um pouco.',
    data_solicitacao: '26/04/2026',
    data_atendimento: '01/05/2026',
    horario_saida: '18:00',
    id_cliente: 'Ricardo Souza',
    contato: '(11) 94444-5555',
    modalidade: 'entrega',
    endereco_completo: 'Rua Padre Eustáquio, 2500, Pe. Eustáquio - Belo Horizonte/MG',
    taxa_entrega_visita: 12.0,
    status_pagamento: 'pago',
    forma_pagamento: 'PIX',
    observacao: 'Entrar em contato antes da entrega.',
    itens: [
      { id_item: 7, nome_item: 'Pão de mel', quantidade: 12, preco_un: 6.5, observacao_item: '' },
      { id_item: 8, nome_item: 'Biscoito amanteigado', quantidade: 6, preco_un: 12.5, observacao_item: '' }
    ],
    valor_total: 165.0
  },
  {
    id: 6,
    tipo: 'orçamento',
    status: 'em análise',
    id_prestador: 'Doce Beagá',
    data_solicitacao: '30/04/2026',
    data_atendimento: '08/05/2026',
    horario_saida: '11:00',
    id_cliente: 'Patrícia Lima',
    contato: '(11) 93333-6666',
    modalidade: 'entrega',
    endereco_completo: 'Rua Bandeirantes, 415, Bloco B, Sion - Belo Horizonte/MG',
    taxa_entrega_visita: 20.0,
    status_pagamento: 'pendente',
    forma_pagamento: 'Boleto',
    observacao: 'Evento corporativo.',
    itens: [
      { id_item: 9, nome_item: 'Coffee break doce', quantidade: 30, preco_un: 16.0, observacao_item: '' }
    ],
    valor_total: 500.0
  },
  {
    id: 7,
    tipo: 'pedido',
    status: 'recusado',
    id_prestador: 'Doce Beagá',
    justificativa_recusa_cancelamento: 'Não aceitamos pedidos para o mesmo dia após as 14h.',
    data_solicitacao: '25/04/2026',
    data_atendimento: '29/04/2026',
    horario_saida: '17:00',
    id_cliente: 'Lucas Ferreira',
    contato: '(11) 92222-7777',
    modalidade: 'entrega',
    endereco_completo: 'Rua Uberaba, 40, Prado - Belo Horizonte/MG',
    taxa_entrega_visita: 8.0,
    status_pagamento: 'pendente',
    forma_pagamento: 'PIX',
    observacao: 'Urgente.',
    itens: [
      { id_item: 10, nome_item: 'Mini tortinhas', quantidade: 20, preco_un: 7.5, observacao_item: '' }
    ],
    valor_total: 158.0
  },
  {
    id: 8,
    tipo: 'orçamento',
    status: 'aceito',
    id_prestador: 'Doce Beagá',
    data_solicitacao: '29/04/2026',
    data_atendimento: '06/05/2026',
    horario_saida: '13:30',
    id_cliente: 'Aline Rocha',
    contato: '(11) 91111-8888',
    modalidade: 'retirada',
    endereco_completo: '',
    taxa_entrega_visita: 0.0,
    status_pagamento: 'pendente',
    forma_pagamento: 'Dinheiro',
    observacao: 'Tema safari.',
    itens: [
      { id_item: 11, nome_item: 'Bolo temático 3kg', quantidade: 1, preco_un: 180.0, observacao_item: '' },
      { id_item: 12, nome_item: 'Cupcake decorado', quantidade: 30, preco_un: 6.0, observacao_item: '' }
    ],
    valor_total: 360.0
  },
  {
    id: 9,
    tipo: 'pedido',
    status: 'finalizado',
    id_prestador: 'Doce Beagá',
    avaliacao: 4.8,
    comentario: 'Muito pontual e produtos bem frescos.',
    data_solicitacao: '28/04/2026',
    data_atendimento: '01/05/2026',
    horario_saida: '08:00',
    id_cliente: 'Bruno Nogueira',
    contato: '(11) 90000-9999',
    modalidade: 'entrega',
    endereco_completo: 'Rua Bahia, 900, Centro - Belo Horizonte/MG',
    taxa_entrega_visita: 12.0,
    status_pagamento: 'pago',
    forma_pagamento: 'PIX',
    observacao: 'Entregar no portão lateral.',
    itens: [
      { id_item: 13, nome_item: 'Cesta de café da manhã', quantidade: 3, preco_un: 65.0, observacao_item: '' }
    ],
    valor_total: 207.0
  },
  {
    id: 10,
    tipo: 'orçamento',
    status: 'finalizado',
    id_prestador: 'Doce Beagá',
    avaliacao: 5.0,
    comentario: 'A embalagem personalizada ficou divina!',
    data_solicitacao: '30/04/2026',
    data_atendimento: '07/05/2026',
    horario_saida: '19:00',
    id_cliente: 'Camila Duarte',
    contato: '(11) 99999-0000',
    modalidade: 'retirada',
    endereco_completo: '',
    taxa_entrega_visita: 0.0,
    status_pagamento: 'pago',
    forma_pagamento: 'Crédito',
    observacao: 'Cores neutras e laço dourado.',
    itens: [
      { id_item: 14, nome_item: 'Caixa personalizada de doces', quantidade: 10, preco_un: 18.5, observacao_item: '' }
    ],
    valor_total: 185.0
  }
];


const SolicitacoesRecebidas = ({navigation}) => {

  const [solicitacoesOriginais, setSolicitacoesOriginais] = useState([]);
  const [dadosFiltrados, setDadosFiltrados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [idPrestadorLogado, setIdPrestadorLogado] = useState(null);

  async function RecuperarUsuarioLogado() {
    try {
      const UsuarioString = await AsyncStorage.getItem('@usuario');

      if (UsuarioString !== null) {
        const usuarioLogado = JSON.parse(UsuarioString);

        if (usuarioLogado.tipo == 'prestador') {
          setIdPrestadorLogado(usuarioLogado.id);
          console.log("Prestador Logado: ", idPrestadorLogado);
        } else {
          console.log("Usuário logado não é do tipo prestador.")
        }
      } else {
        console.log("Usuário logado não encontrado.")
      }
    } catch (error) {
      console.error("Erro ao buscar dados no AsyncStorage: ", error);
    }
  }

  useEffect(() => {
    RecuperarUsuarioLogado();
  }, []);

  useEffect(() =>{
    async function carregarDados() {
      if (idPrestadorLogado === null) return;
      setCarregando(true);
      //console.log('1. iniciando a busca para o prestador: ', idPrestadorLogado);

      const dados = await ExibirSolicitacoesRecebidas(idPrestadorLogado);
      //console.log('2. dados retornados do service: ', JSON.stringify(dados, null, 2));

      setSolicitacoesOriginais(dados);
      setDadosFiltrados(dados);
      setCarregando(false);
    }

    carregarDados();

  }, [idPrestadorLogado])

  const handleFiltrar = (filtros) => {
    if(!filtros) return;

    const { busca, tipo, status, dataAtendimento, dataSolicitacao } = filtros;

    let resultado = solicitacoesOriginais.filter((item) => {

        const matchBusca = !busca || 
          (item.nome_cliente?.toLowerCase()?.includes(busca.toLowerCase())) || 
          item.id?.toString().includes(busca) ||
          item.observacao?.toLowerCase()?.includes(busca.toLowerCase()) ||
          item.itens?.some(subItem => 
            subItem.nome_item?.toLowerCase()?.includes(busca.toLowerCase()) ||
            subItem.observacao_item?.toLowerCase()?.includes(busca.toLowerCase())
          );
        
        const matchTipo = !tipo || item.tipo?.toLowerCase() === tipo.toLowerCase();

        const matchStatus = !status || item.status?.toLowerCase() === status.toLowerCase();

        const matchDataAtend = !dataAtendimento || 
          (item.data_atendimento &&
            new Date(item.data_atendimento).toLocaleDateString('pt-BR') === new Date (dataAtendimento).toLocaleDateString('pt-BR'));
        
        
        const matchDataSolicit = !dataSolicitacao || 
          (item.data_solicitacao &&
            new Date(item.data_solicitacao).toLocaleDateString('pt-BR') === new Date(dataSolicitacao).toLocaleDateString('pt-BR'));

      return matchBusca && matchTipo && matchStatus && matchDataAtend && matchDataSolicit;
    });

    setDadosFiltrados(resultado);
  };

  const coresSeloStatus = {
    'em análise': '#f9f764',
    'aceito': '#65bd6a',
    'recusado': '#fa7f6a',
    'finalizado': '#6cb2f9',
    'cancelado':'#fa7f6a'
  };

  const iconSeloStatus = {
    'em análise': 'clipboard-text-search',
    'aceito': 'receipt-text-check',
    'recusado': 'close-circle-outline',
    'finalizado': 'package-check',
    'cancelado': 'cancel'
  };

  const coresIconSeloStatus = {
    'em análise': '#9d9b14',
    'aceito': '#048201',
    'recusado': '#b02e17',
    'finalizado': '#093a6b',
    'cancelado': '#b02e17'
  };

  const formatarData = (dataIso) => {
    return formatarDataHoraDispositivo(dataIso);
    if (!dataIso) return '';
    const [dataParte, horaParte] = String(dataIso).split('T');
    const partesData = dataParte?.split('-') || [];

    if (partesData.length !== 3) {
      return dataIso;
    }

    const [ano, mes, dia] = partesData;
    const horaFormatada = horaParte ? ` às ${horaParte.slice(0, 5)}h` : '';

    return `${dia}/${mes}/${ano}${horaFormatada}`;
  };


const formatarNomeCurto = (nomeCompleto) => {
  if (!nomeCompleto) return '';
  
  const partesDoNome = nomeCompleto.trim().split(/\s+/);
  
  if (partesDoNome.length <= 1) return nomeCompleto;
  
  const primeiroNome = partesDoNome[0];
  const ultimoNome = partesDoNome[partesDoNome.length - 1];
  
  return `${primeiroNome} ${ultimoNome}`;
};

  const renderItem = ({ item }) => (
    <Card style={styles.card}>
      <TouchableOpacity 
        onPress={() => navigation.navigate('DetalhesSolRec', { 
          item: item,
          onStatusAtualizado: (idSolicitacao, novoStatus, justificativa = null, dadosExtras = {}) => {
            const atualizarLista = (listaAntiga) => 
              listaAntiga.map((solicitacao) => {
                if (solicitacao.id === idSolicitacao) {
                  return { 
                    ...solicitacao, 
                    status: novoStatus,
                    justificativa_recusa_cancelamento: justificativa,
                    ...dadosExtras
                  };
                }
                return solicitacao;
              });

            setSolicitacoesOriginais(prev => atualizarLista(prev));
            setDadosFiltrados(prev => atualizarLista(prev));
          }
        })}
      >

        <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 10, justifyContent: 'space-between'}}>

          <Text style={[styles.titulo, {paddingLeft: 10}]}>Solicitação #{item.id}</Text>

          <View style={{flexDirection: 'row'}}>
            <View style={[styles.seloCard, {textTransform: 'capitalize', backgroundColor: coresSeloStatus[item.status]}]}>
              <MaterialCommunityIcons name={iconSeloStatus[item.status]} size={11} color={coresIconSeloStatus[item.status]} style={{marginRight: 4}} />
              <Text style={styles.textoSelo}>{item.status}</Text>
            </View>

            {item.status === 'finalizado' && item.avaliacao_cliente && (
              <View style={[styles.seloCard, {backgroundColor: '#f9e476'}]}>
                <MaterialCommunityIcons name='star' size={11} color='#c0a200' style={{marginRight: 4}} />
                <Text style={styles.textoSelo}>{item.avaliacao_cliente}</Text>
              </View>
            )}
          </View>
        </View>

        {item.avaliacao_media_cliente && (
          <View style={styles.info}>
            <View style={[styles.info, {marginLeft: 19, alignItems: 'center', marginBottom: 5}]}>
              <MaterialCommunityIcons name="account" size={13} color="#4488cb" style={[styles.icon, {marginBottom: 2}]} />
              <Text style={{fontSize: 11}}>{formatarNomeCurto(item.nome_cliente)} </Text>
            </View>

            <View style={[styles.info, {marginLeft: 5, alignItems: 'center', marginBottom: 5, backgroundColor: '#4487cb43', paddingLeft: 2, paddingRight: 5, borderRadius: 10, paddingVertical: 0}]}>
              <Text style={{fontSize: 10}}> {<MaterialCommunityIcons name='star' size={11} color="#4488cb"></MaterialCommunityIcons >} {item.avaliacao_media_cliente.toFixed(1)}/5.0</Text>
            </View>
          </View>
          
        )}

        {!item.avaliacao_media_cliente && (
          <View style={styles.info}>
            <View style={[styles.info, {marginLeft: 19, alignItems: 'center', marginBottom: 5}]}>
              <MaterialCommunityIcons name="account" size={13} color="#4488cb" style={[styles.icon, {marginBottom: 2}]} />
              <Text style={{fontSize: 11}}>{formatarNomeCurto(item.nome_cliente)} </Text>
            </View>

            <View style={[styles.info, {marginLeft: 5, alignItems: 'center', marginBottom: 5, backgroundColor: '#4487cb43', paddingLeft: 2, paddingRight: 5, borderRadius: 10, paddingVertical: 0}]}>
              <Text style={{fontSize: 10}}> 1ª Avaliação!</Text>
            </View>
          </View>
        )}

        <View style={[styles.info, {marginBottom: 5, paddingLeft: 10, alignItems: 'center'}]}>
          <MaterialCommunityIcons name={item.tipo == 'pedido' ? 'cart' : 'file-find'} size={13} color="#4488cb" style={[styles.icon, {marginBottom: 2}]} />
          <Text style={{fontSize: 13, textTransform: 'capitalize'}}>{item.tipo}</Text>
        </View>

        <View style={styles.cardRowContainer}>
          <View style={styles.colunaConteudo}>
            <View style={styles.row}>
              <View style={styles.content}>
                    
                {item.itens?.slice(0, 2).map((subItem, index) => (
                  <View key={subItem.id_item || index} style={styles.info}>
                    <Text style={styles.textoItem}>
                      {subItem.quantidade}× {subItem.nome_item}
                    </Text>
                  </View>
                ))}

                {item.itens?.length > 2 && (
                  <View style={styles.info}>
                    <Text style={styles.textoReticencias}>
                      e mais {item.itens.length - 2} {item.itens?.length - 2 === 1 ? "item" : "itens"}
                    </Text>
                  </View>
                )}

                {item.observacao && (
                  <View style={[styles.info, {marginTop: 5}]}>
                    <MaterialCommunityIcons name="comment-processing" size={13} color="#4488cb" style={[styles.icon, {opacity: 0.5}]} />
                    <Text style={styles.obs}>{item.observacao}</Text>
                  </View>
                )}

                <Divider style={{height: 1, marginVertical: 8, width: "95%", alignSelf: "center"}}/>

                <View style={[styles.row, {justifyContent: 'space-between', paddingRight: 10}]}>

                  <View style={styles.info}>
                    <MaterialCommunityIcons name="package" size={13} color="#4488cb" style={styles.icon} />
                    <Text style={{fontSize: 13}}>{formatarData(item.data_atendimento)}</Text>
                  </View>

                  <View style={styles.info}>
                    <MaterialCommunityIcons name={item.modalidade == 'visita'? 'truck' : item.modalidade == 'entrega'? 'moped' : "storefront"} size={13} color="#4488cb" style={styles.icon} />
                    <Text style={{textTransform: 'capitalize', fontSize: 13}}>{item.modalidade}</Text>
                  </View>

                </View>
              </View>
            </View>
          </View>

          <View style={styles.colunaSeta}>
            <MaterialCommunityIcons name="chevron-right" size={25} color="#888" style={{marginBottom: 40}} /> 
          </View>

        </View>
      </TouchableOpacity>
    </Card>
      
  );

  return (
    <Container>
      <View style={styles.fixedHeader}>
        <View style={styles.headerContent}>
          <HomeHeader />
        </View>
      
        <View style={styles.titleContainer}>
          <Text style={styles.title}>
            Solicitações de Serviço
          </Text>
        </View>
      </View>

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
    backgroundColor: 'white',
    margin: 10,
    padding: 5,
    borderRadius: 15,
    paddingBottom: 10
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
    paddingRight: 3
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
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginHorizontal: 5,
    opacity: 0.7
  },
  textoSelo: {
    fontSize: 10,
    textTransform: 'capitalize',
    opacity: 0.7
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
  },
  textoItem:{
    marginLeft: 15,
    fontSize: 13,
    color: "#0000008a",
    borderStyle: 'solid',
    borderLeftColor: "#4487cb7e",
    borderLeftWidth: 1,
    paddingLeft: 5
  },
  textoReticencias:{
    fontSize: 11,
    marginLeft: 30,
    color:"#a5a5a5",
    fontStyle: 'italic'
  },
  obs: {
    fontSize: 13
  },
  fixedHeader: {
    top: 0,
    left: 0,
    right: 0,
    zIndex: 999,
    backgroundColor: '#FFFFFF',
  },

  headerContent: { 
    paddingHorizontal: 24,
    paddingTop: 30,
    backgroundColor: '#FFFFFF',
  },

  titleContainer: {
    width: '100%',
    backgroundColor: '#00A2AD',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  }
});

export default SolicitacoesRecebidas;
