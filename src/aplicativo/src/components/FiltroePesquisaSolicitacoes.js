import React, { useState } from 'react';
import { StyleSheet, View, Modal, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Searchbar, Button, Chip } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const PesquisaFiltro = ({ onFiltrar }) => {
  const [busca, setBusca] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const [tipo, setTipo] = useState(null);
  const [status, setStatus] = useState(null);
  const [dataAtendimento, setDataAtendimento] = useState(null);
  const [dataSolicitacao, setDataSolicitacao] = useState(null);

  const [showPicker, setShowPicker] = useState(false);
  const [tempMode, setTempMode] = useState('atendimento');

  const aplicarFiltro = () => {
    onFiltrar({ busca, tipo, status, dataAtendimento, dataSolicitacao });
    setModalVisible(false);
  };

  const limparFiltro = () => {
    setBusca('');
    setTipo(null);
    setStatus(null);
    setDataAtendimento(null);
    setDataSolicitacao(null);
    onFiltrar({
      busca: '',
      tipo: null,
      status: null,
      dataAtendimento: null,
      dataSolicitacao: null,
    });
    setModalVisible(false);
  };

  const openDatePicker = (mode) => {
    setTempMode(mode);
    setShowPicker(true);
  };

  const onDateChange = (event, selectedDate) => {
    setShowPicker(false);
    if (selectedDate) {
      if (tempMode === 'atendimento') {
        setDataAtendimento(selectedDate);
      } else {
        setDataSolicitacao(selectedDate);
      }
    }
  };

  const STATUS_OPCOES = [
    { valor: 'em análise', label: 'Em Análise', icone: 'clipboard-text-search' },
    { valor: 'aceito', label: 'Aceito', icone: 'receipt-text-check' },
    { valor: 'recusado', label: 'Recusado', icone: 'close-circle-outline' },
    { valor: 'cancelado', label: 'Cancelado', icone: 'cancel'},
    { valor: 'finalizado', label: 'Finalizado', icone: 'package-check' },
  ];

  return (
    <View style={styles.grupo}>
      <Searchbar
        style={styles.pesquisa}
        placeholder="Pesquisar..."
        placeholderTextColor="#555"
        value={busca}
        inputStyle={{ color: '#000' }}
        onChangeText={(text) => {
          setBusca(text);
          onFiltrar({ busca: text, tipo, status, dataAtendimento, dataSolicitacao });
        }}
      />

      <TouchableOpacity
        style={styles.filtro}
        onPress={() => setModalVisible(true)}>
        <MaterialCommunityIcons name="filter" size={22} color="#000" />
      </TouchableOpacity>

      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.tituloPrincipal}>Filtrar Solicitações Recebidas</Text>

              <Text style={styles.titulo}>Tipo</Text>
              <View style={styles.row}>
                <Chip
                  selected={tipo === 'orçamento'}
                  onPress={() =>
                    setTipo(tipo === 'orçamento' ? null : 'orçamento')
                  }
                  style={styles.chip}>
                  <MaterialCommunityIcons name="text-box-search" size={14} color="black" style={styles.icon} /> Orçamentos
                </Chip>
                <Chip
                  selected={tipo === 'pedido'}
                  onPress={() => setTipo(tipo === 'pedido' ? null : 'pedido')}
                  style={styles.chip}>
                  <MaterialCommunityIcons name="cart" size={14} color="black" style={styles.icon} /> Pedidos
                </Chip>
              </View>

              <Text style={styles.titulo}>Status</Text>
              <View style={styles.row}>
                {STATUS_OPCOES.map((item) => (
                  <Chip
                    key={item.valor}
                    selected={status === item.valor}
                    onPress={() => setStatus(status === item.valor ? null : item.valor)}
                    style={styles.chip}
                    textStyle={{ textTransform: 'none' }}
                  >
                    <MaterialCommunityIcons name={item.icone} size={14} color="black" style={styles.icon} /> {item.label} 
                  </Chip>
                ))}
              </View>

              <Text style={styles.titulo}>Data de Solicitação</Text>
              <TouchableOpacity
                style={styles.inputData}
                onPress={() => openDatePicker('solicitacao')}>
                <MaterialCommunityIcons style={styles.icon}
                  name="calendar"
                  size={20}
                  color="#555"
                />
                <Text>
                  {dataSolicitacao
                    ? dataSolicitacao.toLocaleDateString('pt-BR')
                    : 'Selecionar data'}
                </Text>
              </TouchableOpacity>

              <Text style={styles.titulo}>Data de Atendimento</Text>
              <TouchableOpacity
                style={styles.inputData}
                onPress={() => openDatePicker('atendimento')}>
                <MaterialCommunityIcons style={styles.icon}
                  name="calendar"
                  size={20}
                  color="#555"
                />
                <Text>
                  {dataAtendimento
                    ? dataAtendimento.toLocaleDateString('pt-BR')
                    : 'Selecionar data'}
                </Text>
              </TouchableOpacity>

              {showPicker && (
                <DateTimePicker
                  value={
                    (tempMode === 'atendimento'
                      ? dataAtendimento
                      : dataSolicitacao) || new Date()
                  }
                  mode="date"
                  display="default"
                  onChange={onDateChange}
                />
              )}

              <View style={styles.botoes}>
                <Button mode="text" textColor="#00A2AD" onPress={limparFiltro}>
                  Limpar
                </Button>
                <Button
                  mode="contained"
                  buttonColor="#00A2AD"
                  onPress={aplicarFiltro}>
                  Aplicar
                </Button>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default PesquisaFiltro;

const styles = StyleSheet.create({
  grupo: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 15,
  },

  pesquisa: {
    flex: 1,
    borderRadius: 30,
    backgroundColor: 'white',
  },

  filtro: {
    width: 45,
    height: 45,
    marginLeft: 5,
    borderRadius: 50,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    borderStyle: 'solid',
    borderColor: '#dcdcdc',
    borderWidth: 1,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modal: {
    backgroundColor: '#fff',
    width: '80%',
    borderRadius: 12,
    padding: 20,
  },

  titulo: {
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
    color: '#093A6B',
  },

  tituloPrincipal: {
    textAlign: 'center',
    fontWeight: 'bolder',
    marginTop: 10,
    marginBottom: 5,
    color: '#093A6B',
  },

  inputData: {
    flexDirection: 'row',
    backgroundColor: '#D9D9D9',
    borderRadius: 8,
    padding: 10,
    marginTop: 5,
  },

  botoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },

  icon: {
    marginRight: 3
  },

  chip:{
    marginBottom: 3,
    marginRight: 3,
    alignSelf: 'flex-start'
  }
});