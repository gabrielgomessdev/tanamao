import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Modal,
  Text,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { Searchbar, Button } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const PesquisaFiltro = ({ onFiltrar }) => {
  const [busca, setBusca] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [ordenacao, setOrdenacao] = useState(null);
  const [tipo, setTipo] = useState(null);

  const [data, setData] = useState(null);
  const [showDate, setShowDate] = useState(false);

  const aplicarFiltro = () => {
    onFiltrar({ busca, ordenacao, tipo, data });
    setModalVisible(false);
  };

  const limparFiltro = () => {
    setBusca('');
    setOrdenacao(null);
    setTipo(null);
    setData(null);
    onFiltrar({ busca: '', ordenacao: null, tipo: null, data: null });
    setModalVisible(false);
  };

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
          onFiltrar({ busca: text, ordenacao, tipo, data });
        }}
      />

      <TouchableOpacity
        style={styles.filtro}
        onPress={() => setModalVisible(true)}
      >
        <MaterialCommunityIcons name="filter" size={22} color="#000" />
      </TouchableOpacity>

      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modal}>

            <Text style={styles.titulo}>Ordenar por</Text>

            <TouchableOpacity onPress={() => setOrdenacao('az')}>
              <Text style={styles.item}>A → Z</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setOrdenacao('estoque')}>
              <Text style={styles.item}>Estoque</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setOrdenacao('local')}>
              <Text style={styles.item}>Local</Text>
            </TouchableOpacity>

            {/* TIPO */}
            <Text style={styles.titulo}>Tipo</Text>

            <TouchableOpacity onPress={() => setTipo('Entrada')}>
              <Text style={styles.item}>Entrada</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setTipo('Saída')}>
              <Text style={styles.item}>Saída</Text>
            </TouchableOpacity>

            {/* DATA */}
            <Text style={styles.titulo}>Data</Text>

            <TouchableOpacity
              style={styles.inputData}
              onPress={() => setShowDate(true)}
            >
              <Text style={{ color: data ? '#000' : '#777' }}>
                {data ? data.toLocaleDateString('pt-BR') : 'Selecionar data'}
              </Text>
            </TouchableOpacity>

            {showDate && Platform.OS !== 'web' && (
              <DateTimePicker
                value={data || new Date()}
                mode="date"
                display="default"
                onChange={(event, selectedDate) => {
                  setShowDate(false);
                  if (selectedDate) setData(selectedDate);
                }}
              />
            )}

            <View style={styles.botoes}>
              <Button textColor="#000" onPress={limparFiltro}>
                Limpar
              </Button>

              <Button textColor="#000" onPress={aplicarFiltro}>
                Aplicar
              </Button>
            </View>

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
    backgroundColor: '#D9D9D9',
  },

  filtro: {
    width: 45,
    height: 45,
    marginLeft: 5,
    borderRadius: 50,
    backgroundColor: '#D9D9D9',
    justifyContent: 'center',
    alignItems: 'center',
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
    color: '#000',
  },

  item: {
    paddingVertical: 10,
    fontSize: 16,
    color: '#000',
  },

  inputData: {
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
});