import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from  'react-native';
import { Card, Divider } from 'react-native-paper';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import HomeHeader from '../../components/home/HomeHeader';
import Container from '../../components/Container';
import Body from '../../components/Body';
import PesquisaEFiltroSOL from '../../components/FiltroePesquisaSolicitacoes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ExibirSolicitacoesFeitas } from '../../services/solicitacoesFeitas';
import { formatarDataHoraDispositivo } from '../../utils/dateTime';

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
  const [solicitacoesOriginais, setSolicitacoesOriginais] = useState([]);

  const [dadosFiltrados, setDadosFiltrados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [idClienteLogado, setIdClienteLogado] = useState(null);

  async function RecuperarUsuarioLogado() {
    try {
      const usuarioString = await AsyncStorage.getItem('@usuario');
      if (usuarioString !== null) {
        const usuarioLogado = JSON.parse(usuarioString);

        if (usuarioLogado.tipo == 'cliente') {
          setIdClienteLogado(usuarioLogado.id);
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

  useEffect(() => {
    async function carregarDados() {
      if (idClienteLogado == null) return;
      setCarregando(true);

      const dados = await ExibirSolicitacoesFeitas(idClienteLogado);

      setSolicitacoesOriginais(dados);
      setDadosFiltrados(dados);
      setCarregando(false);
    }

    carregarDados();
  }, [idClienteLogado])

  const handleFiltrar = (filtros) => {
    const { busca, tipo, status, dataAtendimento, dataSolicitacao } = filtros;
    let resultado = solicitacoesOriginais.filter((item) => {
        
        const matchBusca = !busca || 
          item.id_cliente?.toString()?.toLowerCase()?.includes(busca.toLowerCase()) || 
          item.nome_prestador?.toLowerCase()?.includes(busca.toLowerCase()) ||
          item.id?.toString().includes(busca) ||
          item.itens?.some(produto => 
            produto.nome_item?.toLowerCase()?.includes(busca.toLowerCase())
          ) ||
          item.observacao?.toLowerCase()?.includes(busca.toLowerCase()) ||
          item.itens?.some(produto =>
            produto.observacao_item?.toLowerCase()?.includes(busca.toLowerCase())
          );
        
        const matchTipo = !tipo || item.tipo.toLowerCase() === tipo.toLowerCase();

        const matchStatus = !status || item.status.toLowerCase() === status.toLowerCase();

        const matchDataAtend = !dataAtendimento || 
          (item.data_atendimento &&
            new Date (item.data_atendimento).toLocaleString('pt-BR') === new Date (dataAtendimento).toLocaleString('pt-BR'));
        
        const matchDataSolicit = !dataSolicitacao ||
          (item.data_solicitacao &&
            new Date (item.data_solicitacao).toLocaleString('pt-BR') === new Date(dataSolicitacao).toLocaleString('pt-BR'));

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

  const renderItem = ({ item }) => (
    <Card style={styles.card}>
      <TouchableOpacity
        onPress={() => navigation.navigate('DetalhesSolFeitas', {
        item: item,
        onStatusAtualizado: (idSolicitacao, novoStatus,
        justificativa = null, dadosExtras = {}) => {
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
        })}>

        <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 10, justifyContent: 'space-between'}}>

          <Text style={[styles.titulo, {paddingLeft: 10}]}>Solicitação #{item.id}</Text>

          <View style={{flexDirection: 'row'}}>
            <View style={[styles.seloCard, {textTransform: 'capitalize', backgroundColor: coresSeloStatus[item.status]}]}>
              <MaterialCommunityIcons name={iconSeloStatus[item.status]} size={11} color={coresIconSeloStatus[item.status]} style={{marginRight: 4}} />
              <Text style={styles.textoSelo}>{item.status}</Text>
            </View>

            {item.status === 'finalizado' && item.avaliacao_prestador && (
              <View style={[styles.seloCard, {backgroundColor: '#f9e476'}]}>
                <MaterialCommunityIcons name='star' size={11} color='#c0a200' style={{marginRight: 4}} />
                <Text style={styles.textoSelo}>{item.avaliacao_prestador}</Text>
              </View>
            )}
          </View>
        </View>

        {item.avaliacao_media_prestador && (
          <View style={styles.info}>
            <View style={[styles.info, {marginLeft: 19, alignItems: 'center', marginBottom: 5}]}>
              <MaterialCommunityIcons name="account" size={13} color="#4488cb" style={[styles.icon, {marginBottom: 2}]} />
              <Text style={{fontSize: 11}}>{item.nome_prestador} </Text>
            </View>

            <View style={[styles.info, {marginLeft: 5, alignItems: 'center', marginBottom: 5, backgroundColor: '#4487cb43', paddingLeft: 2, paddingRight: 5, borderRadius: 10, paddingVertical: 0}]}>
              <Text style={{fontSize: 10}}> {<MaterialCommunityIcons name='star' size={11} color="#4488cb"></MaterialCommunityIcons >} {item.avaliacao_media_prestador.toFixed(1)}/5.0</Text>
            </View>
          </View>
          
        )}

        {!item.avaliacao_media_prestador && (
          <View style={styles.info}>
            <View style={[styles.info, {marginLeft: 19, alignItems: 'center', marginBottom: 5}]}>
              <MaterialCommunityIcons name="account" size={13} color="#4488cb" style={[styles.icon, {marginBottom: 2}]} />
              <Text style={{fontSize: 11}}>{item.nome_prestador} </Text>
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

export default SolicitacoesFeitas;
