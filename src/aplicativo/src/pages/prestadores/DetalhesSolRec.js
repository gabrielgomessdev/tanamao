import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Modal, TouchableOpacity, TouchableWithoutFeedback, TextInput } from 'react-native';
import { Button, Divider, BottomNavigation} from 'react-native-paper';
import { useRoute } from '@react-navigation/native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

import Titulo from '../../components/Titulo';
import HomeHeader from '../../components/home/HomeHeader';
import Header from '../../components/Header';
import Container from '../../components/Container';
import Body from '../../components/Body';

import BarraInteracao from '../../components/BarraInteracaoSolicitacoesPrest';

import { AceitarSolicitacao, RecusarSolicitacao } from '../../services/solicitacoesRecebidas';

const DetalhesScreen = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [motivo, setMotivo] = useState('');
  const [idSelecionado, setIdSelecionado] = useState(null);

  const route = useRoute();

  const { item } = route.params || {};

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

  const tituloPagina = isOS ? `Ordem de Serviço #${item.id}` : `Solicitação de Serviço #${item.id}`;

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
      <meta charset="UTF-8">
      <style>

        @page { margin: 8mm; }

        table td { padding: 4px; } /* Itens da tabela bem compactos */

        .total-box { margin: 10px auto; } /* Menos espaço no totalizador */

        body { font-family: 'Helvetica', sans-serif; color: #333; padding: 20px; font-size: 12px; line-height: 1.2;}
        .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #00A2AD; padding-bottom: 10px; }
        .header h1 { color: #00A2AD; margin: 0; font-size: 24px; }
        
        .section-marker { 
          background-color: #00A2AD; 
          color: white; 
          padding: 4px 10px; 
          border-radius: 20px; 
          font-weight: bold; 
          font-size: 14px; 
          margin-top: 8px;
          margin-bottom: 10px;
          text-align: center;
        }

        .row { display: flex; flex-direction: row; justify-content: space-between; margin-bottom: 10px; }
        .col { flex: 1; }
        
        .elemento { margin-bottom: 5px; font-size: 13px; }
        .label { color: #00A2AD; font-weight: bold; margin-right: 5px; }
        .valor { color: #000; }

        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        th { color: #00A2AD; border-bottom: 2px solid #c0e8ea; padding: 8px; text-align: left; font-size: 13px; }
        td { padding: 8px; border-bottom: 1px solid #eee; font-size: 13px; }
        
        .obs-item { font-style: italic; color: #666; font-size: 11px; margin-left: 10px; }
        
        .total-box { 
          background-color: #c0e8ea; 
          width: fit-content; 
          margin: 20px auto; 
          padding: 10px 20px; 
          border-radius: 15px; 
          font-weight: bold; 
          color: #333;
        }

        .footer { margin-top: 15px; text-align: center; font-size: 10px; color: #999; }
      </style>
    </head>
    <body>

      <div class="header">
          <img src="${logoHTML}" style="width: 400px; height: auto; margin-bottom: 10px;" />
          <div style="display: flex; justify-content: center; width: 100%; margin-bottom: 20px;">
  
            <div style="display: flex; align-items: center;">
              <img src='https://lh3.googleusercontent.com/d/1sTeoAOM55RWgy8w2LzakyU3AIG5Nonzh' 
                  style="width: 60px; height: 60px; margin-right: 15px; border-radius: 50%;">
              <h1 style="margin: 0;">${item.id_prestador}</h1>
            </div>

          </div>
        </div>

      <div class="header">
        <h1>${tituloPagina}</h1>
      </div>

      <div class="section-marker">
        ${item.status === 'em análise' || item.status === 'recusado' ? "DADOS DA SOLICITAÇÃO" : "DADOS DA ORDEM DE SERVIÇO"}
      </div>

      <div class="row">
        <div class="col">
          <div class="elemento"><span class="label">ID:</span> <span class="valor">${item.id}</span></div>
          <div class="elemento"><span class="label">Tipo:</span> <span class="valor" style="text-transform: capitalize;">${item.tipo}</span></div>
        </div>
        <div class="col">
          <div class="elemento"><span class="label">Recebimento:</span> <span class="valor">${formatarDataSemHora(item.data_solicitacao)}</span></div>
          <div class="elemento"><span class="label">Status:</span> <span class="valor" style="text-transform: capitalize;">${item.status}</span></div>
        </div>
      </div>

      ${item.observacao ? `
        <div class="elemento"><span class="label">Observação:</span> <span class="valor">${item.observacao}</span></div>
      ` : ''}

      ${item.status === 'recusado' || item.status === 'cancelado' ? `
        <div class="elemento" style="margin-top:10px;"><span class="label">Justificativa:</span> <span class="valor">${item.justificativa_recusa_cancelamento}</span></div>
      ` : ''}

      <div class="section-marker">DADOS DO CLIENTE</div>
      <div class="row">
        <div class="col">
          <div class="elemento"><span class="label">Nome:</span> <span class="valor">${item.id_cliente}</span></div>
        </div>
        <div class="col">
          <div class="elemento"><span class="label">Contato:</span> <span class="valor">${item.contato}</span></div>
        </div>
      </div>

      <div class="section-marker">DADOS DE ENTREGA OU RETIRADA</div>
      <div class="row">
        <div class="col">
          <div class="elemento"><span class="label">Modalidade:</span> <span class="valor" style="text-transform: capitalize;">${item.modalidade}</span></div>
          <div class="elemento"><span class="label">Prazo:</span> <span class="valor">${formatarData(item.data_atendimento)}</span></div>
        </div>
        ${item.modalidade === 'entrega' || item.modalidade === 'visita' ? `
          <div class="col">
            <div class="elemento"><span class="label">Taxa:</span> <span class="valor">R$ ${item.taxa_entrega_visita.toFixed(2)}</span></div>
          </div>
        ` : ''}
      </div>
      ${item.modalidade === 'entrega' || item.modalidade === 'visita' ? `
        <div class="elemento"><span class="label">Endereço:</span> <span class="valor">${item.endereco_completo}</span></div>
      ` : ''}

      <div class="section-marker">DADOS DO SERVIÇO</div>
      <table>
        <thead>
          <tr>
            <th>Qtd</th>
            <th>Item</th>
            <th style="text-align: right;">Preço</th>
          </tr>
        </thead>
        <tbody>
          ${item.itens.map(prod => `
            <tr>
              <td>${prod.quantidade.toString().padStart(2, '0')}</td>
              <td>
                ${prod.nome_item}
                ${prod.observacao_item ? `<br/><span class="obs-item">Obs: ${prod.observacao_item}</span>` : ''}
              </td>
              <td style="text-align: right;">R$ ${(prod.quantidade * prod.preco_un).toFixed(2)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div class="total-box">
        Total em itens: R$ ${(item.valor_total - item.taxa_entrega_visita).toFixed(2)}
      </div>


      ${item.status === 'finalizado' ? `
        <div class="section-marker">AVALIAÇÃO</div>
        <div class="elemento"><span class="label">Nota:</span> <span class="valor">${item.avaliacao.toFixed(2)}</span></div>
        <div class="elemento"><span class="label">Comentário:</span> <span class="valor">${item.comentario}</span></div>
      ` : ''}


      <div class="section-marker">DADOS DE PAGAMENTO</div>
      <div class="row">
        <div class="col">
          <div class="elemento"><span class="label">Status:</span> <span class="valor" style="text-transform: capitalize;">${item.status_pagamento}</span></div>
          <div class="elemento"><span class="label">Valor Total:</span> <span class="valor">R$ ${item.valor_total.toFixed(2)}</span></div>
        </div>
        <div class="col">
          <div class="elemento"><span class="label">Forma:</span> <span class="valor">${item.forma_pagamento}</span></div>
        </div>
      </div>

      <div style="min-height: 90%; display: flex; flex-direction: column; justify-content: space-between;">
        <div class="footer" style="page-break-inside: avoid;">
          TÁ NA MÃO!® • Gerado em ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR')}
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
  if (!dataIso) return '';
  const [data, hora] = dataIso.split('T');
  const [ano, mes, dia] = data.split('-');
  return `${dia}/${mes}/${ano} às ${hora.substring(0, 5)}h`;
};

const formatarDataSemHora = (dataIso) => {
  if (!dataIso) return '';
  const [data, hora] = dataIso.split('T');
  const [ano, mes, dia] = data.split('-');
  return `${dia}/${mes}/${ano}`;
};

function abrirModalRecusa(id) {
  setIdSelecionado(id);
  setMotivo('');
  setModalVisible(true);
}

async function handleSalvar() {
  if (!motivo.trim()) return alert("Dê uma justificativa ao cliente!");
    
  await recusarSolicitacao(item.id, motivo);
  setModalVisible(false);
  navigation.goBack();
}

async function handleAceitar() {
  await AceitarSolicitacao(item.id);
  alert("Solicitação aceita com sucesso!");
  navigation.goBack();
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
        iconRight="receipt-text-send"
        onPressRight={() => handleExport()}
      />
      <Body>
          {item.status == 'em análise' && (
            <View>
              <View style={styles.options}>
                <Button
                  style={styles.btnAceitar}
                  mode="contained"
                  uppercase={false}
                  onPress={handleAceitar}>
                  <MaterialCommunityIcons
                    name="receipt-text-check"
                    size={15}
                    color="#15777E"
                    style={styles.icon}
                  />
                  <Text style={styles.textoBotaoAceitar}>Aceitar</Text>
                </Button>

              <Button
                style={styles.btnRecusar}
                mode="contained"
                uppercase={false}
                onPress={() => {
                  setMotivo('');
                  setModalVisible(true);
                }}>
                <MaterialCommunityIcons
                  name="close-circle-outline"
                  size={15}
                  color="#DF4519"
                  style={styles.icon}
                />
                <Text style={styles.textoBotaoRecusar}>Recusar</Text>
              </Button>
            </View>
            <Divider style={[styles.divisor, { height: 1, marginBottom: 10 }]} />
          </View>
          )}

        <Modal
            visible={modalVisible}
            transparent={true}
            animationType="fade"
            onRequestClose={() => setModalVisible(false)}
          >

            <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
              <View style={styles.overlay}>
                <TouchableWithoutFeedback>
                  <View style={styles.modalContainer}>
              
                    <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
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
                        onPress={handleSalvar}>
                        <Text style={styles.saveButtonText}>
                          Confirmar recusa
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </TouchableWithoutFeedback>
                </View>
              </TouchableWithoutFeedback>
        </Modal>

        <ScrollView style={{marginBottom: 50}}>


      </ScrollView>

      </Body>
      <BarraInteracao
        status={item.status}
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
    fontWeight: 'bold',
    fontSize: 15,
    color: 'white'
  },

  options: {
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 20,
    justifyContent: 'space-evenly'
  },

  icon: {
    marginRight: 3,
    marginTop: 3
  },

  btnAceitar: {
    backgroundColor: '#47D2DC',
    borderRadius: 10,
    margin: 5,
    elevation: 5
  },

  textoBotaoAceitar: {
    color: '#15777E',
    fontSize: 12
  },

  btnNegociar: {
    backgroundColor: '#3795E4',
    borderRadius: 10,
    margin: 5,
    elevation: 5
  },

  textoBotaoNegociar: {
    color: '#0F60A5',
    fontSize: 12
  },

  btnRecusar: {
    backgroundColor: '#FFA1A1',
    borderRadius: 10,
    margin: 5,
    elevation: 5
  },

  textoBotaoRecusar: {
    color: '#DF4519',
    fontSize: 12
  },

  divisor: {
    marginHorizontal: 10
  },

  elemento: {
    flexDirection: 'row',
    marginHorizontal: 5,
    marginBottom: 10,
    alignItems: 'center'
  },

  label: {
    flexDirection: 'row',
    marginRight: 5,
    fontSize: 10,
    alignItems: 'center'
  },

  iconDetail: {
    backgroundColor: '#c0e8ea',
    borderRadius: 15,
    paddingHorizontal: 5,
    paddingVertical: 5,
    alignItems: 'center'
  },

  textLabel: {
    fontWeight: 'bold',
    marginLeft: 5,
    color: '#00A2AD'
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
    marginVertical: 3
  },
  
    overlay: {
    flex: 1,
    backgroundColor:
      'rgba(15,23,42,0.45)',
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
});

export default DetalhesScreen;