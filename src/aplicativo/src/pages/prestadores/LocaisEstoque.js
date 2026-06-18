import React, {
  useCallback,
  useState,
} from 'react';

import {
  listarLocaisEstoque,
  cadastrarLocalEstoque,
  editarLocalEstoque,
  excluirLocalEstoque,
} from '../../services/locaisEstoqueService';

import {
  listarMovimentacoes,
} from '../../services/movimentacoesService';

import { useFocusEffect } from '@react-navigation/native';

import {
  StyleSheet,
  View,
  Modal,
  FlatList,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Alert,
} from 'react-native';

import { Text } from 'react-native-paper';

import { Ionicons } from '@expo/vector-icons';

import HomeHeader from '../../components/home/HomeHeader';
import FormInput from '../../components/ui/FormInput';

import LocalEstoque from '../../components/LocalEstoque';

import AsyncStorage from '@react-native-async-storage/async-storage';

const LocaisEstoque = () => {
  const [modalVisible, setModalVisible] =
    useState(false);

  const [editando, setEditando] =
    useState(false);

  const [itemEditando, setItemEditando] =
    useState(null);

  const [nome, setNome] = useState('');
  const [endereco, setEndereco] =
    useState('');

  const [observacao, setObservacao] =
    useState('');

  const [locais, setLocais] =
    useState([]);

  useFocusEffect(
    useCallback(() => {
      carregarLocais();
    }, [])
  );

  const carregarLocais = async () => {
    try {
      const usuario =
        JSON.parse(
          await AsyncStorage.getItem(
            '@usuario'
          )
        );

      const locaisData =
        await listarLocaisEstoque(
          usuario.id
        );

      const movimentacoes =
        await listarMovimentacoes();

      const locaisComEstoque =
        locaisData.map((local) => {
          let estoque = 0;

          movimentacoes.forEach((mov) => {
            if (mov.local === local.nome) {
              if (mov.tipo === 'Entrada') {
                estoque += Number(
                  mov.quantidade
                );
              }

              if (mov.tipo === 'Saída') {
                estoque -= Number(
                  mov.quantidade
                );
              }
            }
          });

          return {
            ...local,
            estoque,
          };
        });

      setLocais(locaisComEstoque);
    } catch (error) {
      console.log(error);
    }
  };

  const abrirNovoModal = () => {
    setEditando(false);

    setItemEditando(null);

    setNome('');
    setEndereco('');
    setObservacao('');

    setModalVisible(true);
  };

  const handleEditar = (item) => {
    setEditando(true);

    setItemEditando(item);

    setNome(item.nome || '');
    setEndereco(item.endereco || '');

    setObservacao(
      item.observacao || ''
    );

    setModalVisible(true);
  };

  const handleSalvar = async () => {
    if (!nome.trim()) {
      Alert.alert(
        'Campo obrigatório',
        'Informe o nome do estoque.'
      );

      return;
    }

    try {
      if (editando) {
        await editarLocalEstoque(
          itemEditando.id,
          {
            ...itemEditando,
            nome,
            endereco,
            observacao,
          }
        );
      } else {
        const usuario =
          JSON.parse(
            await AsyncStorage.getItem(
              '@usuario'
            )
          );

        await cadastrarLocalEstoque({
          nome,
          endereco,
          observacao,
          prestadorId: usuario.id,
        });
      }

      await carregarLocais();

      setModalVisible(false);

      Alert.alert(
        'Sucesso',
        editando
          ? 'Local atualizado com sucesso.'
          : 'Local cadastrado com sucesso.'
      );
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível salvar o local.'
      );
    }
  };

  const handleExcluir = async (id) => {
    try {
      await excluirLocalEstoque(id);

      await carregarLocais();

      Alert.alert(
        'Sucesso',
        'Local excluído com sucesso.'
      );
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível excluir o local.'
      );
    }
  };

  return (
    <View style={styles.page}>
      <View style={styles.fixedHeader}>
        <View style={styles.headerContent}>
          <HomeHeader />
        </View>

        <View style={styles.titleContainer}>
          <Text style={styles.title}>
            Locais de estoque
          </Text>
        </View>
      </View>

      <View style={styles.container}>
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            Locais cadastrados
          </Text>

          <Text style={styles.infoDescription}>
            {locais.length} locais
            disponíveis para armazenar
            produtos.
          </Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.addButton}
            onPress={abrirNovoModal}>
            <Ionicons
              name="add-circle-outline"
              size={18}
              color="#fff"
            />

            <Text
              style={
                styles.addButtonText
              }>
              Adicionar local
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.divider} />

        <FlatList
          data={locais}
          keyExtractor={(item) =>
            item.id.toString()
          }
          renderItem={({ item }) => (
            <LocalEstoque
              dados={item}
              onEditar={
                handleEditar
              }
              onExcluir={
                handleExcluir
              }
            />
          )}
          showsVerticalScrollIndicator={
            false
          }
          contentContainerStyle={{
            paddingTop: 6,
            paddingBottom: 14,
          }}
          ListFooterComponent={() => (
            <View style={styles.footer}>
              <Ionicons
                name="checkmark-circle-outline"
                size={18}
                color="#94A3B8"
              />

              <Text
                style={
                  styles.footerText
                }>
                Fim da lista
              </Text>
            </View>
          )}
          ListEmptyComponent={() => (
            <Text style={styles.emptyText}>
              Nenhum local cadastrado.
            </Text>
          )}
        />

        <Modal
          visible={modalVisible}
          transparent
          animationType="fade">
          <TouchableWithoutFeedback
            onPress={() =>
              setModalVisible(false)
            }>
            <View style={styles.overlay}>
              <TouchableWithoutFeedback>
                <View
                  style={
                    styles.modalContainer
                  }>
                  <TouchableOpacity
                    style={
                      styles.closeButton
                    }
                    onPress={() =>
                      setModalVisible(false)
                    }>
                    <Ionicons
                      name="close"
                      size={22}
                      color="#64748B"
                    />
                  </TouchableOpacity>

                  <Text
                    style={
                      styles.modalTitle
                    }>
                    {editando
                      ? 'Editar local'
                      : 'Adicionar local'}
                  </Text>

                  <Text
                    style={
                      styles.modalSubtitle
                    }>
                    Configure um local
                    para organização do
                    estoque.
                  </Text>

                  <View style={styles.form}>
                    <FormInput
                      label="Nome do estoque"
                      placeholder="Ex.: Loja Centro"
                      value={nome}
                      onChange={setNome}
                    />

                    <FormInput
                      label="Endereço"
                      placeholder="Digite o endereço"
                      value={endereco}
                      onChange={
                        setEndereco
                      }
                    />

                    <FormInput
                      label="Observação"
                      placeholder="Informações adicionais"
                      value={observacao}
                      onChange={
                        setObservacao
                      }
                      multiline
                      numberOfLines={4}
                    />
                  </View>

                  <TouchableOpacity
                    style={
                      styles.saveButton
                    }
                    onPress={
                      handleSalvar
                    }>
                    <Text
                      style={
                        styles.saveButtonText
                      }>
                      {editando
                        ? 'Salvar alterações'
                        : 'Adicionar local'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      </View>
    </View>
  );
};

export default LocaisEstoque;


const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
  },

  page: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  fixedHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 999,
    backgroundColor: '#FFFFFF',
  },

  headerContent: {
    paddingHorizontal: 24,
    paddingTop: 42,
    paddingBottom: 12,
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
  },

  container: {
    paddingTop: 220,
    paddingHorizontal: 10,
    paddingBottom: 190,
  },

  infoCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE5F0',
    padding: 18,
    marginTop: 5,
  },

  infoTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1D1D1D',
    marginBottom: 4,
  },

  infoDescription: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 21,
  },

  actions: {
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 10,
  },

  addButton: {
    width: 190,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#1976D2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  addButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },

  divider: {
    height: 1,
    width: '82%',
    alignSelf: 'center',
    backgroundColor: '#E2E8F0',
    marginTop: 2,
    marginBottom: 6,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingTop: 10,
    paddingBottom: 15,
  },

  footerText: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '600',
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#94A3B8',
    fontSize: 14,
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
});