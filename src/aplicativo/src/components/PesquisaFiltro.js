import React, { useState } from 'react';

import {
  StyleSheet,
  View,
  Modal,
  Text,
  TouchableOpacity,
  Platform,
} from 'react-native';

import { Searchbar } from 'react-native-paper';

import DateTimePicker from '@react-native-community/datetimepicker';

import { MaterialCommunityIcons } from '@expo/vector-icons';

const PesquisaFiltro = ({
  onFiltrar,

  mostrarTipo = false,
  mostrarData = false,

  mostrarEstoque = true,
  mostrarLocal = true,
}) => {
  const [busca, setBusca] =
    useState('');

  const [modalVisible, setModalVisible] =
    useState(false);

  const [ordenacao, setOrdenacao] =
    useState(null);

  const [tipo, setTipo] =
    useState(null);

  const [data, setData] =
    useState(null);

  const [showDate, setShowDate] =
    useState(false);

  const aplicarFiltro = () => {
    onFiltrar({
      busca,
      ordenacao,
      tipo,
      data,
    });

    setModalVisible(false);
  };

  const limparFiltro = () => {
    setBusca('');

    setOrdenacao(null);

    setTipo(null);

    setData(null);

    onFiltrar({
      busca: '',
      ordenacao: null,
      tipo: null,
      data: null,
    });

    setModalVisible(false);
  };

  return (
    <View style={styles.grupo}>
      <Searchbar
        style={styles.pesquisa}
        iconColor="#64748B"
        placeholder="Pesquisar..."
        placeholderTextColor="#555"
        value={busca}
        inputStyle={{
          color: '#1E293B',
          fontSize: 14,
        }}
        onChangeText={(text) => {
          setBusca(text);

          onFiltrar({
            busca: text,
            ordenacao,
            tipo,
            data,
          });
        }}
      />

      <TouchableOpacity
        style={styles.filtro}
        onPress={() =>
          setModalVisible(true)
        }>
        <MaterialCommunityIcons
          name="filter"
          size={22}
          color="#000"
        />
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.titulo}>
              Ordenar por
            </Text>

            <TouchableOpacity
              onPress={() =>
                setOrdenacao('az')
              }>
              <Text style={styles.item}>
                A → Z
              </Text>
            </TouchableOpacity>

            {mostrarEstoque && (
              <TouchableOpacity
                onPress={() =>
                  setOrdenacao(
                    'estoque'
                  )
                }>
                <Text style={styles.item}>
                  Estoque
                </Text>
              </TouchableOpacity>
            )}

            {mostrarLocal && (
              <TouchableOpacity
                onPress={() =>
                  setOrdenacao(
                    'local'
                  )
                }>
                <Text style={styles.item}>
                  Local
                </Text>
              </TouchableOpacity>
            )}

            {mostrarTipo && (
              <>
                <Text
                  style={
                    styles.titulo
                  }>
                  Tipo
                </Text>

                <TouchableOpacity
                  onPress={() =>
                    setTipo(
                      'Entrada'
                    )
                  }>
                  <Text
                    style={
                      styles.item
                    }>
                    Entrada
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() =>
                    setTipo(
                      'Saída'
                    )
                  }>
                  <Text
                    style={
                      styles.item
                    }>
                    Saída
                  </Text>
                </TouchableOpacity>
              </>
            )}

            {mostrarData && (
              <>
                <Text
                  style={
                    styles.titulo
                  }>
                  Data
                </Text>

                <TouchableOpacity
                  style={
                    styles.inputData
                  }
                  onPress={() =>
                    setShowDate(true)
                  }>
                  <Text
                    style={{
                      color: data
                        ? '#000'
                        : '#777',
                    }}>
                    {data
                      ? data.toLocaleDateString(
                          'pt-BR'
                        )
                      : 'Selecionar data'}
                  </Text>
                </TouchableOpacity>

                {showDate &&
                  Platform.OS !==
                    'web' && (
                    <DateTimePicker
                      value={
                        data ||
                        new Date()
                      }
                      mode="date"
                      display="default"
                      onChange={(
                        event,
                        selectedDate
                      ) => {
                        setShowDate(
                          false
                        );

                        if (
                          selectedDate
                        ) {
                          setData(
                            selectedDate
                          );
                        }
                      }}
                    />
                  )}
              </>
            )}

            <View style={styles.botoes}>
              <TouchableOpacity
                activeOpacity={0.8}
                style={
                  styles.botaoLimpar
                }
                onPress={
                  limparFiltro
                }>
                <Text
                  style={
                    styles.textoBotaoLimpar
                  }>
                  Limpar
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                style={
                  styles.botaoAplicar
                }
                onPress={
                  aplicarFiltro
                }>
                <Text
                  style={
                    styles.textoBotaoAplicar
                  }>
                  Aplicar
                </Text>
              </TouchableOpacity>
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
    marginHorizontal: 10,
    marginTop: 14,
    marginBottom: 10,
  },

  pesquisa: {
    flex: 1,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#DCE5F0',
    elevation: 0,
  },

  filtro: {
    width: 52,
    height: 52,
    marginLeft: 10,
    borderRadius: 16,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#DCE5F0',
    justifyContent: 'center',
    alignItems: 'center',
  },

  overlay: {
    flex: 1,
    backgroundColor:
      'rgba(15,23,42,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
  },

  modal: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 22,
  },

  titulo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 14,
    marginBottom: 10,
  },

  item: {
    fontSize: 14,
    color: '#475569',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 14,
    marginBottom: 10,
  },

  inputData: {
    height: 52,
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DCE5F0',
    paddingHorizontal: 14,
    justifyContent: 'center',
    marginTop: 2,
  },

  botoes: {
    flexDirection: 'row',
    justifyContent:
      'space-between',
    gap: 10,
    marginTop: 24,
  },

  botaoLimpar: {
    flex: 1,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },

  botaoAplicar: {
    flex: 1,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#1976D2',
    alignItems: 'center',
    justifyContent: 'center',
  },

  textoBotaoLimpar: {
    color: '#475569',
    fontSize: 14,
    fontWeight: 'bold',
  },

  textoBotaoAplicar: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});