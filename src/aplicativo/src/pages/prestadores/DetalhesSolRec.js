import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Modal, TouchableOpacity, TouchableWithoutFeedback, TextInput, Alert } from 'react-native';
import { Card, Divider} from 'react-native-paper';
import { useRoute } from '@react-navigation/native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { ReceiptText, Star, User, Wallet, Van, Package, StarHalf} from 'lucide-react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import RNPickerSelect from 'react-native-picker-select';

import Titulo from '../../components/Titulo';
import HomeHeader from '../../components/home/HomeHeader';
import Container from '../../components/Container';
import Body from '../../components/Body';

import BarraInteracao from '../../components/BarraInteracaoSolicitacoesPrest';

import { AceitarSolicitacao, RecusarSolicitacao,  RegistrarPagamento, AvaliarCliente} from '../../services/solicitacoesRecebidas';
import { RelatarProblema } from '../../services/relatarProblemaService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { formatarDataDispositivo, formatarDataHoraDispositivo } from '../../utils/dateTime';

const DetalhesScreen = ({ navigation }) => {
  const [modalRecusaVisible, setModalRecusaVisible] = useState(false);
  const [modalAceiteVisible, setModalAceiteVisible] = useState(false);
  const [modalRegPagamentoVisible, setModalRegPagamentoVisible] = useState(false);
  const [motivo, setMotivo] = useState('');
  const [modalProblemaVisible, setModalProblemaVisible] = useState(false);
  const [relato, setRelato] = useState('');
  const [modalAvaliacaoVisible, setModalAvaliacaoVisible] = useState(false);
  const [avaliacao, setAvaliacao] = useState('');
  const [comentario, setComentario] = useState('');
  const [idPrestadorLogado, setIdPrestadorLogado] = useState(null);
  async function RecuperarUsuarioLogado() {
    try {
      const UsuarioString = await AsyncStorage.getItem('@usuario');

      if (UsuarioString !== null) {
        const usuarioLogado = JSON.parse(UsuarioString);

        if (usuarioLogado.tipo == 'prestador') {
          setIdPrestadorLogado(usuarioLogado.id);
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

  const route = useRoute();

  const { item: itemInicial, onStatusAtualizado } = route.params || {};

  const [item, setItem] = useState(itemInicial);

  useEffect(() => {
    setItem(itemInicial);
  }, [itemInicial]);

  if (!item) {
    return (
      <View>
        <Text>Erro ao carregar dados.</Text>
      </View>
    );
  }

  const handleExport = async () => {
  const isOS = item.status === 'aceito' || item.status === 'finalizado';
  const logoHTML = `https://lh3.googleusercontent.com/u/0/d/1wkGn8V9oXp8SIUqOSj3imrB5MPTgDrp5`;

  const logoEstabelecimento = ``;

  const tituloPagina = isOS ? `Ordem de Serviço #${item.id}` : `Solicitação de Serviço #${item.id}`;

  const htmlContent = `
    <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <title>Ordem de Serviço</title>
        <style>
          /* Reset e Variáveis simulando o ambiente do React Native */
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          }

          /* Novo estilo para o cabeçalho alinhado nas extremidades */
          .header-container {
            max-width: 480px;
            margin: 0 auto 15px auto;
            display: flex;
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
            padding: 0 10px;
          }

          .perfil-bloco {
            display: flex;
            flex-direction: row;
            align-items: center;
          }

          .perfil-nome {
            margin: 0;
            font-size: 18px;
            font-weight: 600;
          }

          body {
            background-color: #f1f5f9;
            padding: 20px;
            color: #000;
          }

          /* Container equivalente ao ScrollView/Container */
          .scroll-view {
            max-width: 480px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
          }

          /* Selo do Card */
          .selo-card {
            margin-top: 5px;
            align-self: center;
            display: flex;
            flex-direction: row;
            align-items: center;
            padding: 2px 6px;
            border-radius: 8px;
            margin-left: 5px;
            margin-right: 5px;
            opacity: 0.7;
            /* Exemplo usando cores fictícias para 'pedido' baseado nas anteriores */
            background-color: #65bd6a; 
            color: #048201;
          }

          .texto-selo {
            font-size: 12px;
            text-transform: capitalize;
            font-weight: bold;
          }

          /* Equivalente ao Card e containerDados */
          .card {
            margin-top: 10px;
            margin-bottom: 10px;
            padding-left: 15px;
            padding-right: 15px;
            padding-top: 10px;
            padding-bottom: 10px;
            background-color: #FFF;
            border-radius: 15px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
            display: flex;
            flex-direction: column;
          }

          /* Cabeçalhos das seções */
          .espaco-titulo-secao {
            display: flex;
            flex-direction: row;
            margin-bottom: 10px;
            align-items: center;
          }

          .titulo-secao {
            font-weight: '500';
            font-size: 16px;
            color: black;
            margin-left: 5px;
          }

          /* Listagem de Chave-Valor (Estilo Tabela Invisível) */
          .listagem-dados {
            padding-left: 5px;
            padding-right: 5px;
            display: flex;
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
          }

          .label-dado {
            color: #b1b1b1;
            font-size: 12px;
            font-weight: 500;
            margin-right: 10px;
          }

          .informacao {
            font-size: 13px;
          }

          .capitalize {
            text-transform: capitalize;
          }

          /* Equivalente ao Divider */
          .divider {
            height: 1px;
            background-color: #e2e8f0;
            margin-top: 5px;
            margin-bottom: 5px;
            border: none;
          }

          /* Listagem de Itens / Produtos */
          .linha-principal {
            display: flex;
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
          }

          /* Distribuição da tabela do mobile */
          .col-qtd { width: 15%; text-align: left; }
          .col-item { width: 55%; text-align: left; }
          .col-preco { width: 30%; text-align: right; }

          .text-label {
            font-weight: bold;
            color: #b1b1b1;
            font-size: 12px;
          }

          .item-row {
            margin-left: 5px;
            margin-right: 5px;
            font-size: 13px;
          }

          .item-text {
            margin-top: 5px;
            margin-bottom: 5px;
          }

          .campo-obs {
            margin-top: 1px;
            display: flex;
            flex-direction: row;
            margin-top: 3px;
            margin-bottom: 3px;
            margin-right: 15px;
          }

          .obs-text {
            font-style: italic;
            margin-left: 2px;
            font-size: 11px;
          }

          /* Marcador de Seção / Totalizador */
          .section-marker {
            background-color: #eeeeee;
            width: 60%;
            align-self: center;
            margin-top: 20px;
            padding: 10px;
            text-align: center;
            border-radius: 20px;
            font-size: 13px;
          }

          /* Ícones SVG embutidos para simular Lucide/Material Icons */
          .svg-icon {
            width: 18px;
            height: 18px;
            display: inline-block;
            vertical-align: middle;
          }
        </style>
      </head>
      <body>

        <div class="header-container">
  <img src="${logoHTML}" style="width: 150px; height: auto;" alt="Logo" />

  <div class="perfil-bloco">
    <img src="${logoEstabelecimento}" 
         style="width: 40px; height: 40px; margin-right: 10px; border-radius: 50%;" alt="Perfil">
    <h1 class="perfil-nome">${item.nome_prestador}</h1>
  </div>
</div>

<div style="max-width: 480px; margin: 0 auto 10px auto; padding: 0 10px;">
  <h1 style="font-size: 22px; font-weight: 700;">${tituloPagina}</h1>
</div>

<div class="scroll-view">

        <div class="scroll-view">

          <div class="selo-card">
            <svg class="svg-icon" style="margin-right: 4px; width: 14px; height: 14px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="$1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            <span class="texto-selo">Pedido</span>
          </div>

          <div class="card">
            <div class="espaco-titulo-secao">
              <svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2.3"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1Z"/><path d="M14 8H8"/><path d="M16 12H8"/><path d="M13 16H8"/></svg>
              <span class="titulo-secao">Dados da ordem de serviço</span>
            </div>
            
            <div class="listagem-dados">
              <span class="label-dado">Identificador</span>
              <span class="informacao">#1</span>
            </div>
            <hr class="divider">
            
            <div class="listagem-dados">
              <span class="label-dado">Status</span>
              <span class="informacao capitalize">Aceito</span>
            </div>
            <hr class="divider">
            
            <div class="listagem-dados">
              <span class="label-dado">Data de recebimento</span>
              <span class="informacao">27/04/2026</span>
            </div>
            <hr class="divider">
            
            <div class="listagem-dados">
              <span class="label-dado">Observação</span>
              <span class="informacao">Entregar direto na recepção.</span>
            </div>
          </div>

          <div class="card">
            <div class="espaco-titulo-secao">
              <svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2.3"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
              <span class="titulo-secao">Dados do serviço</span>
            </div>

            <div class="linha-principal" style="margin-bottom: 3px;">
              <span class="text-label col-qtd">Qtd</span>
              <span class="text-label col-item">Item</span>
              <span class="text-label col-preco">Preço</span>
            </div>

            <div class="item-row">
              <div class="linha-principal item-text">
                <span class="col-qtd">03</span>
                <span class="col-item">Bolo caseiro</span>
                <span class="col-preco">R$ 84.00</span>
              </div>
              <div class="campo-obs">
                <span class="text-label" style="font-style: italic;">Obs: </span>
                <span class="obs-text">Sabores variados</span>
              </div>
              <hr class="divider">
            </div>

            <div class="item-row">
              <div class="linha-principal item-text">
                <span class="col-qtd">10</span>
                <span class="col-item">Suco natural 500ml</span>
                <span class="col-preco">R$ 80.00</span>
              </div>
              <hr class="divider">
            </div>

            <div class="section-marker">
              <span>Total em itens: R$ 164.00</span>
            </div>
          </div>

          <div class="card">
            <div class="espaco-titulo-secao">
              <svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2.3"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
              <span class="titulo-secao">Dados de entrega</span>
            </div>
            
            <div class="listagem-dados">
              <span class="label-dado">Modalidade</span>
              <span class="informacao capitalize">entrega</span>
            </div>
            <hr class="divider">
            
            <div class="listagem-dados">
              <span class="label-dado">Taxa</span>
              <span class="informacao">R$ 15.00</span>
            </div>
            <hr class="divider">
            
            <div class="listagem-dados">
              <span class="label-dado">Data de saída</span>
              <span class="informacao">30/04/2026 às 15:00h</span>
            </div>
          </div>

          <div class="card">
            <div class="espaco-titulo-secao">
              <svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2.3"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <span class="titulo-secao">Dados do cliente</span>
            </div>
            
            <div class="listagem-dados">
              <span class="label-dado">Nome</span>
              <span class="informacao">Carlos Henrique</span>
            </div>
            <hr class="divider">
            
            <div class="listagem-dados">
              <span class="label-dado">Contato</span>
              <span class="informacao">(11) 97777-2222</span>
            </div>
          </div>

          <div class="card">
            <div class="espaco-titulo-secao">
              <svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2.3"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
              <span class="titulo-secao">Dados de pagamento</span>
            </div>
            
            <div class="listagem-dados">
              <span class="label-dado">Situação</span>
              <span class="informacao capitalize">pago</span>
            </div>
            <hr class="divider">
            
            <div class="listagem-dados">
              <span class="label-dado">Tipo de pagamento</span>
              <span class="informacao capitalize">Dinheiro</span>
            </div>
            <hr class="divider">
            
            <div class="listagem-dados">
              <span class="label-dado">Valor</span>
              <span class="informacao" style="font-weight: bold;">R$ 179.00</span>
            </div>
          </div>

          <div class="card">
            <div class="espaco-titulo-secao">
              <svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2.3"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              <span class="titulo-secao">Avaliação</span>
            </div>
            
            <div class="listagem-dados">
              <span class="label-dado">Nota do cliente</span>
              <span class="informacao">4.5 / 5.0</span>
            </div>
            <hr class="divider">
            
            <div class="listagem-dados">
              <span class="label-dado">Comentário</span>
              <span class="informacao">O pão de mel estava incrível, mas a embalagem amassou um pouco.</span>
            </div>
          </div>

        </div>

      </body>
      </html>
  `;

  try {
    const { uri } = await Print.printToFileAsync({ html: htmlContent });
    await Sharing.shareAsync(uri, { UTI: '.pdf', mimeType: 'application/pdf' });
  } catch (error) {
    console.error("Erro ao gerar PDF:", error);
  }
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

const formatarDataSemHora = (dataIso) => {
  return formatarDataDispositivo(dataIso);
  if (!dataIso) return '';
  const [dataParte] = String(dataIso).split('T');
  const partesData = dataParte?.split('-') || [];

  if (partesData.length !== 3) {
    return dataIso;
  }

  const [ano, mes, dia] = partesData;
  return `${dia}/${mes}/${ano}`;
};

const handleAvaliarCliente = async () =>{
  if(avaliacao < 0.5) {
    Alert.alert(
      "Atenção!",
      "Por favor, atribua uma nota à sua avaliação. A pontuação mínima é de 0.5 pontos."
    );
    return;

  } else if (item.avaliacao_prestador) {
    Alert.alert(
      "Atenção!",
      "O cliente já foi avaliado nessa solicitação. Confira a nota atribuída no detalhamento da solicitação, na seção de avaliações."
    );
    return;
  }

  const sucesso = await AvaliarCliente(item.id, avaliacao,comentario);

  if (sucesso) {
    Alert.alert(
      "Sucesso!",
      "Sua avaliação foi enviada!",
      [{text: 'Voltar'}]
    );
    if(onStatusAtualizado) {
      onStatusAtualizado(item.id, 'finalizado')
    }

    setItem(prev => ({...prev, avaliacao_prestador: avaliacao, comentario_prestador: comentario}));
    setModalAvaliacaoVisible(false);
  }
}

const handleSalvarRecusa = async () => {
  if (!motivo.trim()) {
    Alert.alert(
      "Atenção!",
      "Por favor, insira uma justificativa ao cliente.",
      [{ text: "Entendi" }]
    );
    return;
  }

  const sucesso = await RecusarSolicitacao(item.id, motivo);

  if (sucesso) {
    Alert.alert(
      "Sucesso!",
      "A solicitação foi recusada!",
      [{text : 'Voltar'}]
    );

    if(onStatusAtualizado) {
      onStatusAtualizado(item.id, 'recusado', motivo);
    }

    setItem(prev => ({ ...prev, status: 'recusado', justificativa_recusa_cancelamento: motivo}));

    setModalRecusaVisible(false);
    //navigation.goBack();
    
  } else {
    Alert.alert(
      "Erro!",
      "Não foi possível recusar a solicitação. Tente novamente.",
      [{text: 'Entendi'}]
    );
  }
};

const [taxaDeslocamento, setTaxaDeslocamento] = useState(null);

const handleSalvarAceite = async () => {
  if (!taxaDeslocamento) {
    Alert.alert(
      "Atenção!",
      "Por favor, insira uma taxa a ser paga pela entrega ou visita. Caso não queira cobrar, insira o valor 0.",
      [{ text: "Entendi" }]
    );
    return;
  }

  const sucesso = await AceitarSolicitacao(item.id, item.modalidade, taxaDeslocamento);

  if (sucesso) {
    Alert.alert(
      "Sucesso!",
      "A solicitação foi aceita!",
      [{text: 'Voltar'}]
    );

    if (onStatusAtualizado) {
      onStatusAtualizado(item.id, 'aceito');
    }

    setItem(prev => ({
      ...prev,
      status: 'aceito',
      taxa_entrega_visita: taxaDeslocamento
    }));
    setModalAceiteVisible(false);
  } else {
    Alert.alert(
      "Erro!",
      'Não foi possível aceitar a solicitação. Tente novamente.');
  }
}

const handleRelatarProblema = async () => {
  if (!relato.trim()) {
    Alert.alert(
      "Atenção!",
      "Por favor, descreva a situação vivenciada.",
      [{ text: "Entendi" }]
    );
    return;
  }
  const sucesso = await RelatarProblema(item.id, idPrestadorLogado, item.id_prestador, item.id_cliente, relato);

  if (sucesso) {
      Alert.alert(
        'Sucesso!',
        "Seu problema foi enviado ao suporte!",
        [{text: 'Voltar'}]
      );
      setRelato('');
      setModalProblemaVisible(false);
  } else {
    Alert.alert('Erro', 'Não foi possível enviar o problema. Tente novamente.');
  }
}

const [meioPagamento, setMeioPagamento] = useState(null);
const [valorTotalOrcamento, setValorTotalOrcamento] = useState('');

const handleConfirmarPagamento = async () => {
  if (!meioPagamento) {
    Alert.alert("Atenção!", "Por favor, selecione uma forma de pagamento.");
    return;
  }

  if (item.tipo === 'orçamento' && !valorTotalOrcamento) {
    Alert.alert("Atenção!", "Por favor, informe o valor total real do orçamento.");
    return;
  }

  const valorEnviar = item.tipo === 'orçamento' ? valorTotalOrcamento : null;

  const sucesso = await RegistrarPagamento(item.id, meioPagamento, valorEnviar);

  if (sucesso) {
    Alert.alert("Sucesso!", "Pagamento registrado com sucesso!");
    setModalRegPagamentoVisible(false); 

    setItem(prev => ({
      ...prev,
      status: 'finalizado',
      status_pagamento: 'pago',
      forma_pagamento: meioPagamento,
      valor_total: item.tipo === 'orçamento' ? Number(valorTotalOrcamento) : prev.valor_total
    }));

    if (onStatusAtualizado) {
      onStatusAtualizado(item.id, 'finalizado', null, {
        status_pagamento: 'pago',
        forma_pagamento: meioPagamento,
        valor_total: item.tipo === 'orçamento' ? Number(valorTotalOrcamento) : item.valor_total
      });
    }

    setMeioPagamento(null);
    setValorTotalOrcamento('');
    //navigation.goBack();
  } else {
    Alert.alert("Erro!", "Não foi possível registrar o pagamento. Tente novamente.");
  }
};


const coresIconSeloTipo = {
  'orçamento': '#6D28D9',
  'pedido': '#4338CA'
};

const coresSeloTipo = {
  'orçamento': '#e9e6fc',
  'pedido': '#e0e8ff'
}


  return (
    <Container>

      <View style={styles.headerContent}>
        <HomeHeader />
      </View>
      
      <Titulo
        title={
          item.status === 'aceito' || item.status === 'finalizado'
            ? `Ordem de serviço #${item.id}`
            : `Solicitação de serviço #${item.id}`
        }
        iconLeft="chevron-left"
        onPressLeft={() => navigation.goBack()}
      />
      <Body>
        
        {/*Modal para a recusa do pedido*/}
        <Modal
          visible={modalRecusaVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setModalRecusaVisible(false)}>

          <TouchableWithoutFeedback onPress={() => setModalRecusaVisible(false)}>
            <View style={styles.overlay}>
              <TouchableWithoutFeedback>
                <View style={styles.modalContainer}>
              
                  <TouchableOpacity style={styles.closeButton} onPress={() => setModalRecusaVisible(false)}>
                    <Ionicons
                      name="close"
                      size={22}
                      color="#64748B"
                    />
                  </TouchableOpacity>

                  <Text style={styles.modalTitle}>
                    Recusar Solicitação de Serviço
                  </Text>

                  <Text style={styles.modalSubtitle}>
                    Para recusar uma solicitação é necessário apresentar uma justificativa ao cliente.
                  </Text>

                  <View style={styles.form}>
                    <Text style={styles.textLabelInput}>Justifique a recusa</Text>
                      <TextInput
                        style={styles.inputArea}
                        placeholder="Descreva a situação que impede de atender ao pedido do cliente. Ex: Falta de material, indisponibilidade da data, impossibilidade de cumprir o prazo indicado."
                        value={motivo}
                        onChangeText={setMotivo}
                        multiline
                        numberOfLines={5}
                      />
                    </View>

                    <TouchableOpacity
                      style={styles.saveButton}
                      onPress={handleSalvarRecusa}>
                      <Text style={styles.saveButtonText}>
                        Confirmar recusa
                      </Text>
                    </TouchableOpacity>
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>

        {/*Modal para o aceite do pedido*/}
        <Modal
          visible={modalAceiteVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setModalAceiteVisible(false)}>

          <TouchableWithoutFeedback onPress={() => setModalAceiteVisible(false)}>
            <View style={styles.overlay}>
              <TouchableWithoutFeedback>
                <View style={styles.modalContainer}>
              
                  <TouchableOpacity style={styles.closeButton} onPress={() => setModalAceiteVisible(false)}>
                    <Ionicons
                      name="close"
                      size={22}
                      color="#64748B"
                    />
                  </TouchableOpacity>

                  <Text style={styles.modalTitle}>
                    Aceitar Solicitação de Serviço
                  </Text>

                  <Text style={styles.modalSubtitle}>
                    Ao aceitar a solicitação, você se compromete a atender o pedido de {item.nome_cliente}, com saída estipulada para {formatarData(item.data_atendimento)}:
                  </Text>

                  {item.itens?.map((produto, index) => (
                    <View key={produto.id_item} style={{marginHorizontal: 5}}>
                    
                      <View style={{flexDirection: 'row', justifyContent: 'space-evenly'}}>
                      
                        <Text style={{alignItems: 'center', marginVertical: 5}}>{produto.quantidade.toString().padStart(2, '0')}×</Text>
                        <Text style={{alignItems: 'center', marginVertical: 5}}>{produto.nome_item}</Text>

                      </View>
                    
                      {produto.observacao_item !== "" && (
                        <View style={styles.campoOBS}>
                          <Text style={[styles.textLabel, {fontStyle: 'italic'}]}>Obs:</Text>
                          <Text style={{fontStyle: 'italic', marginLeft: 2}}>{produto.observacao_item}</Text>
                        </View>
                      )}

                      <Divider style={styles.divisor} />

                    </View>

                  ))}

                  {item.modalidade !== 'retirada' &&(
                    <View style={{marginTop: 20}}>
                      <Text style={styles.modalSubtitle}>
                        Essa solicitação será concluída por meio de uma {item.modalidade}.
                      </Text>

                      <View style={styles.form}>
                        <Text style={styles.textLabelInput}>Valor cobrado pelo deslocamento</Text>
                          <TextInput
                            style={[styles.inputArea, {height: '10px'}]}
                            placeholder="Ex.: 15.00"
                            value={taxaDeslocamento}
                            onChangeText={setTaxaDeslocamento}
                            keyboardType="numeric"
                          />
                      </View>
                    </View>
                  )}

                  <TouchableOpacity
                    style={styles.saveButton}
                    onPress={handleSalvarAceite}>
                    <Text style={styles.saveButtonText}>
                      Confirmar aceite
                    </Text>
                  </TouchableOpacity>
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>

        {/*Modal para registrar pagamento*/}
        <Modal
          visible={modalRegPagamentoVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setModalRegPagamentoVisible(false)}>

          <TouchableWithoutFeedback onPress={() => setModalRegPagamentoVisible(false)}>
            <View style={styles.overlay}>
              <TouchableWithoutFeedback>
                <View style={styles.modalContainer}>
              
                  <TouchableOpacity style={styles.closeButton} onPress={() => setModalRegPagamentoVisible(false)}>
                    <Ionicons
                      name="close"
                      size={22}
                      color="#64748B"
                    />
                  </TouchableOpacity>

                  <Text style={styles.modalTitle}>
                    Registrar pagamento
                  </Text>

                  <Text style={styles.modalSubtitle}>
                    No ato da solicitação, o cliente registrou preferência pelo pagamento em {item.forma_pagamento}.
                  </Text>

                  <View style={styles.form}>
                      <Text style={styles.textLabelInput}>Indique a forma de pagamento usada:</Text>
            
                      <RNPickerSelect
                        onValueChange={(value) => setMeioPagamento(value)}
                        value={meioPagamento}
                        placeholder={{ label: 'Selecione uma opção...', value: null }}
                        items={[
                          { label: 'Pix', value: 'pix' },
                          { label: 'Cartão de Débito', value: 'debito' },
                          { label: 'Cartão de Crédito', value: 'credito' },
                          { label: 'Boleto Bancário', value: 'boleto' },
                          { label: 'Dinheiro', value: 'dinheiro' },
                        ]}
                        style={pickerSelectStyles}
                      />

                      {item.tipo === 'orçamento' && (
                        <View style={{ marginTop: 10 }}>
                          <Text style={styles.textLabelInput}>Valor Total Real (R$):</Text>
                          <TextInput
                            style={styles.inputArea}
                            placeholder="Ex: 350.00"
                            value={valorTotalOrcamento}
                            onChangeText={setValorTotalOrcamento}
                            keyboardType="numeric" 
                          />
                        </View>
                      )}
                    </View>

                    <TouchableOpacity
                      style={styles.saveButton}
                      onPress={handleConfirmarPagamento}>
                      <Text style={styles.saveButtonText}>
                        Confirmar Pagamento
                      </Text>
                    </TouchableOpacity>
                    
                  </View>
                </TouchableWithoutFeedback>
              </View>
            </TouchableWithoutFeedback>
          </Modal>

        {/*Modal para relato de problema*/}
        <Modal
          visible={modalProblemaVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setModalProblemaVisible(false)}>

          <TouchableWithoutFeedback onPress={() => setModalProblemaVisible(false)}>
            <View style={styles.overlay}>
              <TouchableWithoutFeedback>
                <View style={styles.modalContainer}>
              
                  <TouchableOpacity style={styles.closeButton} onPress={() => setModalProblemaVisible(false)}>
                    <Ionicons
                      name="close"
                      size={22}
                      color="#64748B"
                    />
                  </TouchableOpacity>

                  <Text style={styles.modalTitle}>
                    Relatar um problema com a solicitação
                  </Text>

                  <Text style={styles.modalSubtitle}>
                    Para relatar um problema e solicitar a ajuda do suporte, é necessário descrever a situação vivenciada do modo mais claro e detalhado possível.
                  </Text>

                  <View style={styles.form}>
                    <Text style={styles.textLabelInput}>Relate a situação vivenciada</Text>
                      <TextInput
                        style={styles.inputArea}
                        placeholder="Descreva o problema enfrentado com o máximo de detalhes possíveis para que possamos te ajudar."
                        value={relato}
                        onChangeText={setRelato}
                        multiline
                        numberOfLines={5}
                      />
                    </View>

                    <TouchableOpacity
                      style={styles.saveButton}
                      onPress={handleRelatarProblema}>
                      <Text style={styles.saveButtonText}>
                        Relatar problema
                      </Text>
                    </TouchableOpacity>
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>

        {/*Modal para avaliação do cliente*/}
        <Modal
          visible={modalAvaliacaoVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setModalAvaliacaoVisible(false)}>

          <TouchableWithoutFeedback onPress={() => setModalAvaliacaoVisible(false)}>
            <View style={styles.overlay}>
              <TouchableWithoutFeedback>
                <View style={styles.modalContainer}>
              
                  <TouchableOpacity style={styles.closeButton} onPress={() => setModalAvaliacaoVisible(false)}>
                    <Ionicons
                      name="close"
                      size={22}
                      color="#64748B"
                    />
                  </TouchableOpacity>

                  <Text style={styles.modalTitle}>
                    Avaliar experiência com o cliente
                  </Text>

                  <Text style={styles.modalSubtitle}>
                    Dê uma nota para a sua experiência de negócio com {item.nome_cliente}.
                  </Text>

                  <View style={styles.form}>
                    <Text style={styles.textLabelInput}>Selecione uma nota entre 0.5 e 5.0 pontos</Text>
                      
                      <View style={styles.starsRow}>
                        {[1, 2, 3, 4, 5].map((index) => {
                          // Exibição da estrela vazia
                          let starComponent = (
                            <Star size={32} color="#CBD5E1" fill="transparent" />
                          );

                          if (avaliacao >= index) {
                            // Exibição da estrela preenchida por completo
                            starComponent = (
                              <Star size={32} color="#EAB308" fill="#EAB308" />
                            );
                          } else if (avaliacao === index - 0.5) {
                            // Exibição da meia estrela
                            starComponent = (
                              <StarHalf size={32} color="#EAB308" fill="#EAB308" />
                            );
                          }

                          return (
                            <View key={index} style={styles.starWrapper}>
                              {starComponent}

                              {/* Espaço de toque */}
                              <View style={styles.touchOverlay}>
                                {/* Lado Esquerdo (Meio Ponto) */}
                                <TouchableOpacity
                                  style={styles.halfTouchTarget}
                                  onPress={() => setAvaliacao(index - 0.5)}
                                  activeOpacity={1}
                                />
                                {/* Lado Direito (Ponto Inteiro) */}
                                <TouchableOpacity
                                  style={styles.halfTouchTarget}
                                  onPress={() => setAvaliacao(index)}
                                  activeOpacity={1}
                                />
                              </View>
                            </View>
                          );
                        })}
                      </View>

                      <Text style={styles.ratingValueText}>
                        {avaliacao > 0 ? `${avaliacao.toFixed(1)} / 5.0` : 'Nenhuma nota selecionada'}
                      </Text>

                      <Text style={styles.textLabelInput}>Acrescente um comentário</Text>
                      <TextInput
                        style={styles.inputArea}
                        placeholder="Explique a nota, indicando o que houve de destaque positivo ou negativo na experiência de vocês."
                        value={comentario}
                        onChangeText={setComentario}
                        multiline
                        numberOfLines={5}
                      />

                    </View>

                    <TouchableOpacity
                      style={styles.saveButton}
                      onPress={handleAvaliarCliente}>
                      <Text style={styles.saveButtonText}>
                        Avaliar cliente
                      </Text>
                    </TouchableOpacity>
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>

        {/* Dados exibidos na tela */}
        <ScrollView>

        <View style={[styles.seloCard, {textTransform: 'capitalize', backgroundColor: coresSeloTipo[item.tipo]}]}>
          <MaterialCommunityIcons name={item.tipo === 'pedido' ? 'cart' : 'text-box-search'} size={14} color={coresIconSeloTipo[item.tipo]} style={{marginRight: 4}} />
          <Text style={styles.textoSelo}>{item.tipo}</Text>
        </View>

        <Card style={styles.containerDados}>
          <View style={styles.espacoTituloSecao}>
            <ReceiptText size={18} color="black" strokeWidth={2.3}></ReceiptText>
           <Text style={styles.tituloSecao}>Dados da {item.status == 'aceito' || item.status == 'finalizado' ? 'ordem' : 'solicitação'} de serviço</Text>
          </View>
          <View style={styles.listagemDados}>
            <Text style={styles.labelDado}>Identificador</Text>
            <Text style={styles.informacao}>#{item.id}</Text>           
          </View>
          <Divider style={{marginVertical: 5}}/>
          <View style={styles.listagemDados}>
            <Text style={styles.labelDado}>Status</Text>
            <Text style={[styles.informacao, {textTransform: 'capitalize'}]}>{item.status}</Text>           
          </View>
          <Divider style={{marginVertical: 5}}/>

          {(item.status === 'recusado' || item.status === 'cancelado') && (
            <>
              <View style={styles.listagemDados}>
                <Text style={styles.labelDado}>Justificativa</Text>
                <Text style={[styles.informacao, {textAlign: 'right', width: '75%'}]}>{item.justificativa_recusa_cancelamento}</Text>           
              </View>
              <Divider style={{marginVertical: 5}}/>
            </>
          )}

          <View style={styles.listagemDados}>
            <Text style={styles.labelDado}>Data de recebimento</Text>
            <Text style={styles.informacao}>{formatarDataSemHora(item.data_solicitacao)}</Text>        
          </View>
          <Divider style={{marginVertical: 5}}/>
          <View style={styles.listagemDados}>
            <Text style={styles.labelDado}>Observação</Text>
            <Text style={[styles.informacao, {width: '75%', textAlign: 'right'}]}>{item.observacao}</Text>           
          </View>
        </Card>

        <Card style={styles.containerDados}>
          <View style={styles.espacoTituloSecao}>
            <Package size={18} color="black" strokeWidth={2.3}></Package>
           <Text style={styles.tituloSecao}>Dados do serviço</Text>
          </View>
          <View>
            <View style={[styles.linhaPrincipal, {marginBottom: 3}]}>
          
            <Text style={styles.textLabel}>Qtd</Text>
            <Text style={styles.textLabel}>Item</Text>
            <Text style={styles.textLabel}>Preço</Text>
          
          </View>
          
          {item.itens?.map((produto, index) => (
            <View key={produto.id_item} style={{marginHorizontal: 5}}>
            
              <View style={styles.linhaPrincipal}>
              
                <Text style={{alignItems: 'center', marginVertical: 5}}>{produto.quantidade.toString().padStart(2, '0')}</Text>
                <Text style={{alignItems: 'center', marginVertical: 5}}>{produto.nome_item}</Text>
                <Text style={{alignItems: 'center', marginVertical: 5}}>R$ {(produto.quantidade * produto.preco_un).toFixed(2)}</Text>

              </View>
            
              {produto.observacao_item !== "" && (
                <View style={styles.campoOBS}>
                  <Text style={[styles.textLabel, {fontStyle: 'italic'}]}>Obs: </Text>
                  <Text style={{fontStyle: 'italic', marginLeft: 2, fontSize: 11}}>{produto.observacao_item}</Text>
                </View>
              )}

              <Divider style={styles.divisor} />

            </View>

          ))}

          <View style={[styles.sectionMarker, {backgroundColor: '#eeeeee', width: "60%", alignSelf: 'center', marginTop: 20}]}>
            <Text>{`Total em itens: R$ ${(item.valor_total - item.taxa_entrega_visita).toFixed(2)}`}</Text>
          </View>
          </View>
        </Card>

        <Card style={styles.containerDados}>
          <View style={styles.espacoTituloSecao}>
            <Van size={18} color="black" strokeWidth={2.3}></Van>
           <Text style={styles.tituloSecao}>Dados de {item.modalidade}</Text>
          </View>
          <View>
            <View style={styles.listagemDados}>
              <Text style={styles.labelDado}>Modalidade</Text>
              <Text style={[styles.informacao, {textTransform: 'capitalize'}]}>{item.modalidade}</Text>        
            </View>
            <Divider style={{marginVertical: 5}}/>
            <View style={styles.listagemDados}>
              <Text style={styles.labelDado}>Taxa</Text>
              <Text style={styles.informacao}> {!item.taxa_entrega_visita
                ? 'A determinar'
                : `R$ ${Number(item.taxa_entrega_visita || 0).toFixed(2)}`}</Text>        
            </View>
            <Divider style={{marginVertical: 5}}/>
            <View style={styles.listagemDados}>
              <Text style={styles.labelDado}>Data de saída</Text>
              <Text style={styles.informacao}>{formatarData(item.data_atendimento)}</Text>        
            </View>
          </View>
        </Card>

        <Card style={styles.containerDados}>
          <View style={styles.espacoTituloSecao}>
            <User size={20} color="black" strokeWidth={2.3}></User>
           <Text style={styles.tituloSecao}>Dados do cliente</Text>
          </View>
          <View>
            <View style={styles.listagemDados}>
              <Text style={styles.labelDado}>Nome</Text>
              <Text style={styles.informacao}>{item.nome_cliente}</Text>        
            </View>
            <Divider style={{marginVertical: 5}}/>
            <View style={styles.listagemDados}>
              <Text style={styles.labelDado}>Contato</Text>
              <Text style={styles.informacao}>{item.contato}</Text>        
            </View>

            {
              (item.avaliacao_media_cliente) && (
                <>
                  <Divider style={{marginVertical: 5}}/>
                  <View style={styles.listagemDados}>
                    <Text style={styles.labelDado}>Avaliação</Text>
                    <Text style={styles.informacao}>{item.avaliacao_media_cliente.toFixed(1)}</Text>        
                  </View>
                </>
              )
            }

          </View>
        </Card>

        <Card style={styles.containerDados}>
          <View style={styles.espacoTituloSecao}>
            <Wallet size={20} color="black" strokeWidth={2.3}></Wallet>
           <Text style={styles.tituloSecao}>Dados de pagamento</Text>
          </View>
          <View>
            <View style={styles.listagemDados}>
              <Text style={styles.labelDado}>Situação</Text>
              <Text style={[styles.informacao, {textTransform: 'capitalize'}] }>{item.status_pagamento}</Text>        
            </View>
            <Divider style={{marginVertical: 5}}/>
            <View style={styles.listagemDados}>
              <Text style={styles.labelDado}>Tipo de pagamento</Text>
              <Text style={[styles.informacao, {textTransform: 'capitalize'}]}>{item.forma_pagamento}</Text>        
            </View>
            <Divider style={{marginVertical: 5}}/>
            <View style={styles.listagemDados}>
              <Text style={styles.labelDado}>Valor</Text>
              <Text style={styles.informacao}>R$ {item.valor_total.toFixed(2)}</Text>        
            </View>
          </View>
        </Card>

        {(item.status === 'finalizado' && (item.avaliacao_cliente || item.avaliacao_prestador)) && (
          <Card style={styles.containerDados}>
            <View style={styles.espacoTituloSecao}>
              <Star size={20} color="black" strokeWidth={2.3}></Star>
              <Text style={styles.tituloSecao}>Avaliação</Text>
            </View>
            {item.avaliacao_cliente && (
              <View>
                <View style={styles.listagemDados}>
                  <Text style={styles.labelDado}>Nota do cliente</Text>
                  <Text style={styles.informacao}>{item.avaliacao_cliente.toFixed(1)} / 5.0</Text>        
                </View>
                <Divider style={{marginVertical: 5}}/>
                <View style={styles.listagemDados}>
                  <Text style={styles.labelDado}>Comentário</Text>
                  <Text style={styles.informacao}>{item.comentario_cliente}</Text>   
                </View>
              </View>
            )}
            {item.avaliacao_cliente && item.avaliacao_prestador && (
              <Divider style={{marginVertical: 5}}/>
            )}
            {item.avaliacao_prestador && (
              <View>
                <View style={styles.listagemDados}>
                  <Text style={styles.labelDado}>Sua nota</Text>
                  <Text style={styles.informacao}>{item.avaliacao_prestador.toFixed(1)} / 5.0</Text>        
                </View>
                <Divider style={{marginVertical: 5}}/>
                <View style={styles.listagemDados}>
                  <Text style={styles.labelDado}>Comentário</Text>
                  <Text style={[styles.informacao, {marginRight: 75, textAlign: 'right'}]}>{item.comentario_prestador}</Text>   
                </View>
              </View>
            )}            
        </Card>
        )}

        </ScrollView>

      </Body>
      <BarraInteracao
        status={item.status}
        status_pagamento={item.status_pagamento}
        avaliacaoCliente={item.avaliacao_cliente}
        avaliacaoPrestador={item.avaliacao_prestador}
        onAvaliar={() => setModalAvaliacaoVisible(true)}
        onEnviar={handleExport}
        onRecusar={() => setModalRecusaVisible(true)}
        onAceitar={() => setModalAceiteVisible(true)}
        onPagar={() => setModalRegPagamentoVisible(true)}
        onRelatarProblema={() => setModalProblemaVisible(true)}
      />
    </Container>
  );
};

const styles = StyleSheet.create({
  sectionMarker: {
    backgroundColor: '#00A2AD',
    padding: 10,
    alignItems: 'center',
    marginBottom: 10,
    borderRadius: 20
  },

  tituloSecao: {
    fontWeight: '500',
    fontSize: 16,
    color: 'black',
    marginLeft: 5
  },

  divisor: {
    marginHorizontal: 10
  },

  textLabel: {
    fontWeight: 'bold',
    marginLeft: 5,
    color: '#b1b1b1'
  },

  espacoDados: {
    flexDirection: 'row',
    marginTop: 5,
    justifyContent: 'space-between'
  },

  coluna: {
    flex: 1,
    gap: 5
  },

  linhaPrincipal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  campoOBS:{
    marginTop: 1,
    flexDirection: 'row',
    marginVertical: 3,
    marginRight: 15,
  },
  
    overlay: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
  },

  modalContainer: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 28,
    padding: 22,
  },

  closeButton: {
    position: 'absolute',
    top: 14,
    right: 14,
    zIndex: 10,
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },

  modalSubtitle: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 21,
    marginBottom: 22,
  },

  form: {
    gap: 14,
  },

  saveButton: {
    width: '100%',
    height: 52,
    borderRadius: 16,
    backgroundColor: '#1976D2',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },

  saveButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },

  textLabelInput: {
    fontWeight: 'bold',
    color: '#00A2AD',
    marginBottom: 5,
  },

  inputArea: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    padding: 10,
    textAlignVertical: 'top',
    height: 100,
  },

  headerContent: {
    paddingHorizontal: 24,
    paddingTop: 30,
    backgroundColor: '#FFFFFF',
  },

  seloCard: {
    marginTop: 5,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginHorizontal: 5,
    opacity: 0.7
  },

  textoSelo: {
    fontSize: 12,
    textTransform: 'capitalize',
    opacity: 0.7
  },

  containerDados:{
    marginVertical: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#FFF',
    borderRadius: 15
  },

  espacoTituloSecao: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'center'
  },

  listagemDados:{
    paddingLeft: 5,
    paddingRight: 5,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  labelDado:{
    color: '#b1b1b1',
    fontSize: 12,
    fontWeight: '500',
    marginRight: 10
  },

  informacao:{
    fontSize: 13
  },
  starsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  starWrapper: {
    position: 'relative',
    width: 40, 
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  touchOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row', 
  },
  halfTouchTarget: {
    flex: 1, 
    height: '100%',
  },
  ratingValueText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#EAB308',
    textAlign: 'center',
    marginBottom: 8,
  },
  saveButtonDisabled: {
    backgroundColor: '#94A3B8',
    opacity: 0.7,
  },
});

const pickerSelectStyles = StyleSheet.create({

  inputIOS: {
    fontSize: 15,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 6,
    color: '#1E293B',
    paddingRight: 30, 
    backgroundColor: '#F8FAFC',
    marginBottom: 14,
  },

  inputAndroid: {
    fontSize: 15,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 6,
    color: '#1E293B',
    paddingRight: 30,
    backgroundColor: '#F8FAFC',
    marginBottom: 14,
  },

  placeholder: {
    color: '#94A3B8',
  }
});

export default DetalhesScreen;
